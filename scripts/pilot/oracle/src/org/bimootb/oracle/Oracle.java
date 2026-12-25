// ⚠ DO NOT REMOVE — scope: CALLOUT/PROCESS ORACLE (see Activator.java). Pilot server only (DB idempiere_pilot).
// Protocol: POST http://127.0.0.1:8097/  body = JSON request, response = JSON. One request at a time.
//   op=callout : {window, tab, parents:[{tab,id}], id?(edit existing row), ctx:{client,org,role,user,wh,date},
//                 steps:[{set:Column, value:v}]}  → {afterNew:{col:val}, steps:[{set,value,msg,fields,trace}], ctxWin:{...}}
//   op=process : {process(AD_Process_ID), recordId?, tableId?, params:[{name, value, valueTo?}], ctx}
//                → {ok, summary, error, logs:[...], pinstance}
//   op=sql     : {sql} read-only SELECT helper (returns rows) — used to stamp reference ids.
// Every value crosses as text for money (BigDecimal.toPlainString), "yyyy-MM-dd HH:mm:ss" for dates, Y/N for booleans.
package org.bimootb.oracle;

import java.io.*;
import java.math.BigDecimal;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.*;

import org.adempiere.base.Core;
import org.adempiere.util.ServerContext;
import org.compiere.model.*;
import org.compiere.process.DocAction;
import org.compiere.process.ProcessInfo;
import org.compiere.process.ProcessInfoParameter;
import org.compiere.process.ProcessInfoLog;
import org.compiere.util.*;
import org.adempiere.util.ProcessUtil;
import org.json.*;
import org.idempiere.db.util.SQLFragment;

public class Oracle implements Runnable {
	private ServerSocket server;
	private Thread thread;
	private volatile boolean running = true;
	private static int windowSeq = 7000;

	public void start() throws IOException {
		server = new ServerSocket();
		server.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), 8097));
		thread = new Thread(this, "bimootb-oracle");
		thread.setDaemon(true);
		thread.start();
		System.out.println("§ORACLE listening 127.0.0.1:8097");
	}
	public void stop() throws IOException { running = false; if (server != null) server.close(); }

	public void run() {
		while (running) {
			try (Socket s = server.accept()) {
				s.setSoTimeout(600000);
				InputStream in = s.getInputStream();
				String head = readHead(in);
				int len = 0;
				for (String line : head.split("\r\n")) {
					if (line.toLowerCase().startsWith("content-length:")) len = Integer.parseInt(line.substring(15).trim());
				}
				byte[] body = in.readNBytes(len);
				String resp;
				try {
					JSONObject req = new JSONObject(new String(body, StandardCharsets.UTF_8));
					resp = handle(req).toString();
				} catch (Throwable t) {
					StringWriter sw = new StringWriter(); t.printStackTrace(new PrintWriter(sw));
					resp = new JSONObject().put("ok", false).put("error", t.toString()).put("stack", sw.toString()).toString();
				}
				byte[] out = resp.getBytes(StandardCharsets.UTF_8);
				OutputStream os = s.getOutputStream();
				os.write(("HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: " + out.length + "\r\nConnection: close\r\n\r\n").getBytes(StandardCharsets.UTF_8));
				os.write(out);
				os.flush();
			} catch (Throwable t) {
				if (running) t.printStackTrace();
			}
		}
	}

	private static String readHead(InputStream in) throws IOException {
		ByteArrayOutputStream b = new ByteArrayOutputStream();
		int c, state = 0;
		while ((c = in.read()) >= 0) {
			b.write(c);
			if ((state == 0 || state == 2) && c == '\r') state++;
			else if ((state == 1 || state == 3) && c == '\n') { state++; if (state == 4) break; }
			else state = 0;
		}
		return b.toString(StandardCharsets.ISO_8859_1);
	}

	private Properties login(JSONObject c) {
		Properties ctx = new Properties();
		int client = c.optInt("client", 11), org = c.optInt("org", 11), role = c.optInt("role", 102), user = c.optInt("user", 101), wh = c.optInt("wh", 103);
		Env.setContext(ctx, Env.AD_CLIENT_ID, client);
		Env.setContext(ctx, Env.AD_ORG_ID, org);
		Env.setContext(ctx, Env.AD_ROLE_ID, role);
		Env.setContext(ctx, Env.AD_USER_ID, user);
		Env.setContext(ctx, Env.M_WAREHOUSE_ID, wh);
		Env.setContext(ctx, Env.LANGUAGE, "en_US");
		Env.setContext(ctx, "#AD_Language", "en_US");
		ServerContext.setCurrentInstance(ctx);
		Timestamp date = c.has("date") ? Timestamp.valueOf(c.getString("date").length() == 10 ? c.getString("date") + " 00:00:00" : c.getString("date")) : null;
		Login login = new Login(ctx);
		String err = login.loadPreferences(new KeyNamePair(org, "org"), new KeyNamePair(wh, "wh"), date, null);
		if (err != null && err.length() > 0) System.out.println("§ORACLE loadPreferences " + err);
		return ctx;
	}

	private JSONObject handle(JSONObject req) throws Exception {
		String op = req.optString("op", "callout");
		Properties ctx = login(req.optJSONObject("ctx") == null ? new JSONObject() : req.getJSONObject("ctx"));
		try {
			if ("callout".equals(op)) return callout(ctx, req);
			if ("process".equals(op)) return process(ctx, req);
			if ("sql".equals(op)) return sql(req);
			// §CACHERESET (bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.5 (e3), 2026-12-19): a fixture changed by psql is invisible to the server while its rows sit in a cache
			//   (MPPProductBOM lines, MProduct): reset the named tables' caches so the next model read sees the database. {"op":"cachereset","tables":["PP_Product_BOM",...]}
			if ("cachereset".equals(op)) {
				JSONObject o = new JSONObject(); JSONArray ts = req.getJSONArray("tables"); int total = 0;
				for (int i = 0; i < ts.length(); i++) { int n = org.compiere.util.CacheMgt.get().reset(ts.getString(i)); o.put(ts.getString(i), n); total += n; }
				o.put("ok", true).put("total", total); System.out.println("§CACHERESET " + o.toString()); return o;
			}
			if ("ctx".equals(op)) return ctxDump(ctx);
			if ("pinstances".equals(op)) return pinstances(ctx, req);
			if ("findquery".equals(op)) return findquery(ctx, req);
			if ("initialquery".equals(op)) return initialquery(ctx, req);
			if ("recentitems".equals(op)) return recentitems(ctx, req);
			if ("tabcust".equals(op)) return tabcust(ctx, req);
			if ("tabmode".equals(op)) return tabmode(ctx, req);
			if ("postdoc".equals(op)) return postdoc(ctx, req);
			if ("creditmemo".equals(op)) return creditmemo(ctx, req);
			if ("makedoc".equals(op)) return makedoc(ctx, req);
			if ("mfgchain".equals(op)) return mfgchain(ctx, req);
			if ("packin".equals(op)) return packin(ctx, req);
			if ("validactions".equals(op)) return validactions(ctx, req);
			if ("userqueries".equals(op)) {   // §UDP-3: FindWindow's saved-query list (MUserQuery.get) + userCanSave per entry
				JSONArray a = new JSONArray();
				for (MUserQuery uq : MUserQuery.get(ctx, req.getInt("tab"))) a.put(new JSONObject().put("id", uq.getAD_UserQuery_ID()).put("name", uq.getName()).put("canSave", uq.userCanSave()));
				return new JSONObject().put("ok", true).put("list", a);
			}
			throw new IllegalArgumentException("unknown op " + op);
		} finally {
			ServerContext.dispose();
		}
	}

	// §UDP-2: the Saved Parameter / Last Run list the process dialog shows (AbstractProcessDialog.querySaved -> MPInstance.get)
	private static JSONObject pinstances(Properties ctx, JSONObject req) {
		JSONArray a = new JSONArray();
		for (MPInstance i : MPInstance.get(ctx, req.getInt("process"), Env.getAD_User_ID(ctx)))
			a.put(new JSONObject().put("id", i.getAD_PInstance_ID()).put("name", i.getName()));
		return new JSONObject().put("ok", true).put("list", a);
	}

	// §UDP-3: a Find query rebuilt through the SAME MQuery overloads FindWindow calls (cmd_saveSimple :2951-3080 / cmd_saveAdvanced
	// :2507-2840, non-EXISTS rows), the legacy WHERE (getWhereClause(true)) and the record ids it selects on this DB.
	// rows: [{col (ColumnSQL), op, v, v2, type: int|num|date|yesno|string, andOr, depth, not}], mode: simple|advanced
	private static Object findVal(String type, Object v) throws Exception {
		if (v == null || v == JSONObject.NULL) return null;
		String s = v.toString();
		if ("int".equals(type)) return Integer.valueOf(new BigDecimal(s).intValue());
		if ("num".equals(type)) return new BigDecimal(s);
		if ("date".equals(type)) return Timestamp.valueOf(s.length() == 10 ? s + " 00:00:00" : s);
		if ("yesno".equals(type)) return Boolean.valueOf("Y".equals(s) || "true".equals(s));
		return s;
	}
	@SuppressWarnings("removal")
	private static JSONObject findquery(Properties ctx, JSONObject req) throws Exception {
		String table = req.getString("table"), mode = req.optString("mode", "advanced");
		MQuery q = new MQuery(table);
		JSONArray rows = req.getJSONArray("rows");
		int openBrackets = 0;
		for (int i = 0; i < rows.length(); i++) {
			JSONObject r = rows.getJSONObject(i);
			String col = r.getString("col"), op = r.getString("op"), type = r.optString("type", "string"), andOr = r.optString("andOr", "AND");
			Object v = findVal(type, r.opt("v")), v2 = findVal(type, r.opt("v2"));
			int depth = r.optInt("depth", 0);
			if (r.has("lB") || r.has("rB")) {   // cmd_saveAdvanced :2620-2636: depth = open brackets after this row's left AND right brackets
				openBrackets += r.optString("lB", "").length(); openBrackets -= r.optString("rB", "").length(); depth = openBrackets;
			}
			if ("advanced".equals(mode) && MQuery.ILIKE.equals(op) && v != null) col = "UPPER(" + col + ")";   // :2687-2690
			if ("simple".equals(mode)) {
				if (MQuery.BETWEEN.equals(op)) q.addRangeRestriction(col, v, v2, r.optString("name", col), String.valueOf(v), String.valueOf(v2), true, 0);
				else q.addRestriction(col, op, v, r.optString("name", col), v == null ? null : v.toString());
			} else if (MQuery.NULL.equals(op) || MQuery.NOT_NULL.equals(op)) {
				q.addRestriction(col, op, null, r.optString("name", col), null, andOr, depth);
			} else if (MQuery.BETWEEN.equals(op)) {
				q.addRangeRestriction(col, v, v2, r.optString("name", col), String.valueOf(v), String.valueOf(v2), andOr, depth);
			} else {
				boolean and = i == 0 || !"OR".contains(andOr), not = andOr.contains("NOT");
				q.addRestriction(col, op, v, r.optString("name", col), v == null ? null : v.toString(), and, not, depth);
			}
		}
		if (req.has("historyDays") && req.getInt("historyDays") > 0)
			q.addRestriction(new SQLFragment(table + ".Created >= getDate()-?", List.of(req.getInt("historyDays"))));
		String where = q.getWhereClause(true);
		JSONArray ids = new JSONArray();
		String key = req.optString("key", table + "_ID");
		String sql = "SELECT " + key + " FROM " + table + " WHERE " + where + (req.has("client") ? " AND " + table + ".AD_Client_ID IN (0," + req.getInt("client") + ")" : "") + " ORDER BY 1";
		SQLFragment sf = q.getSQLFilter(true);
		String sqlP = "SELECT " + key + " FROM " + table + " WHERE " + sf.sqlClause() + (req.has("client") ? " AND " + table + ".AD_Client_ID IN (0," + req.getInt("client") + ")" : "") + " ORDER BY 1";
		try (PreparedStatement ps = DB.prepareStatement(sqlP, null)) {
			int pi = 1; for (Object p : sf.parameters()) ps.setObject(pi++, p);
			try (ResultSet rs = ps.executeQuery()) { while (rs.next()) ids.put(rs.getObject(1).toString()); }
		}
		return new JSONObject().put("ok", true).put("where", where).put("whereP", sf.sqlClause()).put("params", new JSONArray(sf.parameters().stream().map(o -> String.valueOf(o)).toArray())).put("ids", ids).put("n", ids.length());
	}

	// §UDP-4: what legacy does when a window opens - AbstractADWindowContent :416-422 (isTransaction -> onlyCurrentRows) + initialQuery
	// :899-991 (IsHighVolume / isQueryRequire) - and the header-tab rows GridTab/GridTable select (GridTable :437-446) through the real classes.
	private static JSONObject initialquery(Properties ctx, JSONObject req) throws Exception {
		int wid = req.getInt("window"), windowNo = 9000 + (int) (System.nanoTime() % 900);
		GridWindow gw = GridWindow.get(ctx, windowNo, wid);
		if (gw == null) return new JSONObject().put("ok", false).put("error", "no window " + wid);
		try {
			gw.initTab(0);
			GridTab t = gw.getTab(0);
			boolean tx = gw.isTransaction();
			JSONObject o = new JSONObject().put("ok", true).put("isTransaction", tx).put("isHighVolume", t.isHighVolume())
				.put("maxQuery", t.getMaxQueryRecords()).put("confirm", MRole.getDefault().getConfirmQueryRecords()).put("table", t.getTableName());
			boolean require = t.isHighVolume();
			if (!require && !tx) {
				t.query(false, 0, 0);
				int n = t.getRowCount();
				o.put("countAll", n);
				require = t.isQueryRequire(n);
			}
			o.put("findFirst", require);
			if (req.optBoolean("ids", false)) {
				t.query(tx, 0, 0);
				int n = t.getRowCount();
				JSONArray ids = new JSONArray();
				String idCol = req.optString("idColumn", null);
				for (int i = 0; i < n; i++) {
					Object v = idCol != null ? t.getValue(i, idCol) : null;
					ids.put(v != null ? String.valueOf(v) : String.valueOf(t.getKeyID(i)));   // a tab without a key field: getKeyID = -1
				}
				o.put("rows", n).put("ids", ids);
			}
			return o;
		} finally {
			gw.dispose();
			Env.clearWinContext(ctx, windowNo);
		}
	}

	// §UDP-6: drive the real MRecentItem (addModifiedField / touchUpdatedRecord, MRecentItem.java:225-299) for the login user, then list
	// getFromUser (:336-349) with getLabel (:354-413). steps: [{op: add|touch, table (AD_Table_ID), record, uu, window, tab}]
	private static JSONObject recentitems(Properties ctx, JSONObject req) {
		int user = Env.getAD_User_ID(ctx), role = Env.getAD_Role_ID(ctx);
		if (req.optBoolean("reset", false)) {   // the harness never deletes behind the model's back: PO delete + cache reset (MRecentItem keeps a static cache)
			for (MRecentItem ri : new Query(ctx, MRecentItem.Table_Name, "AD_User_ID=? AND AD_Client_ID=?", null).setParameters(user, Env.getAD_Client_ID(ctx)).<MRecentItem>list()) ri.deleteEx(true);
			CacheMgt.get().reset(MRecentItem.Table_Name);
			CacheMgt.get().reset(MSysConfig.Table_Name);   // a SysConfig row the harness set (RecentItems_MaxSaved) must be seen
		}
		JSONArray steps = req.optJSONArray("steps");
		if (steps != null) for (int i = 0; i < steps.length(); i++) {
			JSONObject st = steps.getJSONObject(i);
			String uu = st.optString("uu", null);
			if ("touch".equals(st.optString("op"))) MRecentItem.touchUpdatedRecord(ctx, st.getInt("table"), st.optInt("record", 0), uu, user);
			else MRecentItem.addModifiedField(ctx, st.getInt("table"), st.optInt("record", 0), uu, user, role, st.optInt("window", 0), st.optInt("tab", 0));
			if (st.optLong("sleepMs", 0) > 0) try { Thread.sleep(st.getLong("sleepMs")); } catch (InterruptedException e) { }
		}
		JSONArray a = new JSONArray();
		for (MRecentItem ri : MRecentItem.getFromUser(ctx, user)) {
			String label = null;
			try { label = ri.getLabel(); } catch (Exception e) { label = "THROWS " + e; }
			a.put(new JSONObject().put("id", ri.getAD_RecentItem_ID()).put("table", ri.getAD_Table_ID()).put("record", ri.getRecord_ID())
				.put("uu", ri.getRecord_UU() == null ? JSONObject.NULL : ri.getRecord_UU()).put("window", ri.getAD_Window_ID()).put("tab", ri.getAD_Tab_ID())
				.put("role", ri.getAD_Role_ID()).put("label", label == null ? JSONObject.NULL : label));
		}
		return new JSONObject().put("ok", true).put("list", a);
	}

	// §GRID-CUSTOM: drive the real MTabCustomization.saveData (MTabCustomization.java :124-147) for the login user + tab, one step at a time,
	// and read the row back through MTabCustomization.get (:90-93) after each step. steps: [{custom, displayedGrid, autoHide}] (null = not set).
	// reset: delete the user's rows for that tab THROUGH the model first (the harness never deletes behind the model's back).
	private static JSONObject tabcust(Properties ctx, JSONObject req) {
		int user = Env.getAD_User_ID(ctx), tab = req.getInt("tab");
		if (req.optBoolean("reset", false))
			for (org.adempiere.model.MTabCustomization t : new Query(ctx, org.adempiere.model.MTabCustomization.Table_Name, "AD_User_ID=? AND AD_Tab_ID=?", null).setParameters(user, tab).<org.adempiere.model.MTabCustomization>list()) t.deleteEx(true);
		JSONArray out = new JSONArray(), steps = req.optJSONArray("steps");
		if (steps != null) for (int i = 0; i < steps.length(); i++) {
			JSONObject st = steps.getJSONObject(i);
			boolean ok = org.adempiere.model.MTabCustomization.saveData(ctx, tab, user, st.isNull("custom") ? null : st.optString("custom"), st.isNull("displayedGrid") ? null : st.optString("displayedGrid", null), null, false, st.isNull("autoHide") ? null : st.optString("autoHide", null));
			org.adempiere.model.MTabCustomization r = org.adempiere.model.MTabCustomization.get(ctx, user, tab, null);
			JSONObject o = new JSONObject().put("ok", ok).put("exists", r != null);
			if (r != null) o.put("custom", r.getCustom() == null ? JSONObject.NULL : r.getCustom()).put("isdisplayedgrid", r.getIsDisplayedGrid() == null ? JSONObject.NULL : r.getIsDisplayedGrid())
				.put("isautohideemptycolumn", r.getIsAutoHideEmptyColumn() == null ? JSONObject.NULL : r.getIsAutoHideEmptyColumn()).put("isquickform", r.isQuickForm() ? "Y" : "N");
			out.put(o);
		}
		if (req.optBoolean("cleanup", true))
			for (org.adempiere.model.MTabCustomization t : new Query(ctx, org.adempiere.model.MTabCustomization.Table_Name, "AD_User_ID=? AND AD_Tab_ID=?", null).setParameters(user, tab).<org.adempiere.model.MTabCustomization>list()) t.deleteEx(true);
		return new JSONObject().put("ok", true).put("steps", out);
	}

	// §OPEN-MODE: the presentation a tab opens in - GridTab.isSingleRow() (:1617-1622: the user's MTabCustomization.IsDisplayedGrid wins, else AD_Tab.IsSingleRow)
	// for every tab of a window; with "cust":{"tab":T,"mode":"Y|N|null"} the user's row is written through saveData first and removed after.
	private static JSONObject tabmode(Properties ctx, JSONObject req) throws Exception {
		int wid = req.getInt("window"), windowNo = 9000 + (int) (System.nanoTime() % 900), user = Env.getAD_User_ID(ctx);
		JSONObject cu = req.optJSONObject("cust");
		if (cu != null) {
			int ct = cu.getInt("tab");
			for (org.adempiere.model.MTabCustomization t : new Query(ctx, org.adempiere.model.MTabCustomization.Table_Name, "AD_User_ID=? AND AD_Tab_ID=?", null).setParameters(user, ct).<org.adempiere.model.MTabCustomization>list()) t.deleteEx(true);
			org.adempiere.model.MTabCustomization.saveData(ctx, ct, user, cu.optString("custom", null), cu.isNull("mode") ? null : cu.optString("mode", null), null, false, null);
		}
		GridWindow gw = GridWindow.get(ctx, windowNo, wid);
		if (gw == null) return new JSONObject().put("ok", false).put("error", "no window " + wid);
		try {
			JSONArray a = new JSONArray();
			for (int i = 0; i < gw.getTabCount(); i++) {
				gw.initTab(i);
				GridTab t = gw.getTab(i);
				a.put(new JSONObject().put("id", t.getAD_Tab_ID()).put("singleRow", t.isSingleRow()).put("name", t.getName()));
			}
			return new JSONObject().put("ok", true).put("tabs", a);
		} finally {
			gw.dispose();
			Env.clearWinContext(ctx, windowNo);
			if (cu != null)
				for (org.adempiere.model.MTabCustomization t : new Query(ctx, org.adempiere.model.MTabCustomization.Table_Name, "AD_User_ID=? AND AD_Tab_ID=?", null).setParameters(user, cu.getInt("tab")).<org.adempiere.model.MTabCustomization>list()) t.deleteEx(true);
		}
	}

	// §G5 (prompts/SQLiteIDEMPIERE.md §G5-SPEC): post one document inside the caller's trx, every schema of its client, with the schema settings the request forces (costingMethod, commitmentType:
	//   UPDATE C_AcctSchema in the SAME trx + fresh MAcctSchema objects; the caller rolls back, no stored schema row changes). The CommitmentType the schemas really carried is echoed.
	private static void postInTrx(Properties ctx, JSONObject req, String table, int tid, int id, String trxName, JSONObject o) throws Exception {
		int client = DB.getSQLValue(trxName, "SELECT AD_Client_ID FROM " + table + " WHERE " + table + "_ID=?", id);
		org.compiere.model.MAcctSchema[] ass = org.compiere.model.MAcctSchema.getClientAcctSchema(ctx, client);
		boolean forced = false;
		for (String[] f : new String[][] { { "costingMethod", "CostingMethod" }, { "commitmentType", "CommitmentType" } })
			if (req.has(f[0])) { forced = true; DB.executeUpdateEx("UPDATE C_AcctSchema SET " + f[1] + "=? WHERE AD_Client_ID=? AND IsActive='Y'", new Object[] { req.getString(f[0]), client }, trxName); }
		if (forced) {
			org.compiere.model.MAcctSchema[] fresh = new org.compiere.model.MAcctSchema[ass.length];
			for (int a = 0; a < ass.length; a++) fresh[a] = new org.compiere.model.MAcctSchema(ctx, ass[a].getC_AcctSchema_ID(), trxName);
			ass = fresh;
		}
		JSONObject ct = new JSONObject();
		for (org.compiere.model.MAcctSchema as : ass) ct.put(String.valueOf(as.getC_AcctSchema_ID()), String.valueOf(as.getCommitmentType()));
		o.put("commitmentType", ct);
		String err;
		try { err = org.compiere.acct.DocManager.postDocument(ass, tid, id, true, req.optBoolean("repost", true), trxName); }
		catch (Throwable e) { err = "EXC " + e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()); }
		o.put("error", err == null ? JSONObject.NULL : err);
		o.put("posted", String.valueOf(DB.getSQLValueString(trxName, "SELECT Posted FROM " + table + " WHERE " + table + "_ID=?", id)));
		o.put("facts", DB.getSQLValue(trxName, "SELECT COUNT(*) FROM Fact_Acct WHERE AD_Table_ID=? AND Record_ID=?", tid, id));
		if (!req.optBoolean("facts", false)) return;
		JSONArray fa = new JSONArray(); boolean all = req.optBoolean("allCols", false);
		try (PreparedStatement ps = DB.prepareStatement("SELECT " + (all ? "*" : "C_AcctSchema_ID, Account_ID, AmtSourceDr, AmtSourceCr, AmtAcctDr, AmtAcctCr, Qty, M_Product_ID, Line_ID, C_Currency_ID") + " FROM Fact_Acct WHERE AD_Table_ID=? AND Record_ID=? ORDER BY C_AcctSchema_ID, Fact_Acct_ID", trxName)) {
			ps.setInt(1, tid); ps.setInt(2, id);
			try (ResultSet rs = ps.executeQuery()) {
				ResultSetMetaData md = rs.getMetaData();
				while (rs.next()) {
					if (all) { JSONObject r = new JSONObject(); for (int c = 1; c <= md.getColumnCount(); c++) r.put(md.getColumnLabel(c).toLowerCase(), toJson(rs.getObject(c))); fa.put(r); }
					else fa.put(new JSONObject().put("s", rs.getInt(1)).put("a", rs.getInt(2)).put("sdr", rs.getBigDecimal(3).toPlainString()).put("scr", rs.getBigDecimal(4).toPlainString()).put("dr", rs.getBigDecimal(5).toPlainString()).put("cr", rs.getBigDecimal(6).toPlainString()).put("qty", rs.getBigDecimal(7) == null ? "0" : rs.getBigDecimal(7).toPlainString()).put("p", rs.getInt(8)).put("l", rs.getInt(9)));
				}
			}
		}
		o.put("factRows", fa);
	}
	// sets: [{"table":T,"id":n,"values":{Col:v,..}}] = a variant of a stored document, written by plain UPDATE in the caller's rolled-back trx (names are checked against the dictionary)
	private static void applySets(Properties ctx, JSONArray sets, String trxName) throws Exception {
		for (int i = 0; sets != null && i < sets.length(); i++) {
			JSONObject st = sets.getJSONObject(i); MTable t = MTable.get(ctx, st.getString("table"));
			if (t == null) throw new IllegalArgumentException("no table " + st.getString("table"));
			JSONObject vs = st.getJSONObject("values"); PO po = t.getPO(0, trxName);
			for (String k : vs.keySet()) {
				if (po.get_ColumnIndex(k) < 0) throw new IllegalArgumentException("no column " + t.getTableName() + "." + k);
				int n = DB.executeUpdateEx("UPDATE " + t.getTableName() + " SET " + k + "=" + (vs.isNull(k) ? "NULL" : "?") + " WHERE " + t.getTableName() + "_ID=?", vs.isNull(k) ? new Object[] { st.getInt("id") } : new Object[] { fromPlain(po, k, vs.get(k)) instanceof Boolean ? ("Y".equals(vs.getString(k)) ? "Y" : "N") : fromPlain(po, k, vs.get(k)), st.getInt("id") }, trxName);
				if (n != 1) throw new IllegalStateException("sets: " + t.getTableName() + " " + st.getInt("id") + " rows=" + n);
			}
		}
	}

	// §UDP-7: post existing pilot documents through the REAL DocManager.postDocument inside ONE transaction that is ROLLED BACK (Posted, Fact_Acct and
	// the document are untouched afterwards). MNote is saved by Doc.post OUTSIDE that trx (null trx), so the op reads the notes it made and deletes them.
	// req: table (name), ids [..], optional repost (default true), costingMethod, commitmentType, sets, facts, allCols (§G5, postInTrx / applySets above postdoc). Result per id: error (postDocument's return), posted (column read in the trx), facts, notes[{msg,text}].
	private static JSONObject postdoc(Properties ctx, JSONObject req) throws Exception {
		String table = req.getString("table");
		MTable mt = MTable.get(ctx, table);
		int tid = mt.getAD_Table_ID();
		JSONArray out = new JSONArray(), ids = req.getJSONArray("ids");
		for (int i = 0; i < ids.length(); i++) {
			int id = ids.getInt(i);
			String trxName = Trx.createTrxName("PostProbe");
			Trx trx = Trx.get(trxName, true);
			JSONObject o = new JSONObject().put("id", id);
			try {
				applySets(ctx, req.optJSONArray("sets"), trxName);
				long t0 = System.currentTimeMillis();
				postInTrx(ctx, req, table, tid, id, trxName, o);
				JSONArray notes = new JSONArray();
				try (PreparedStatement ps = DB.prepareStatement("SELECT n.AD_Note_ID, m.Value, n.TextMsg, n.Reference, n.AD_User_ID, n.AD_Client_ID, n.AD_Org_ID, n.Processed FROM AD_Note n LEFT JOIN AD_Message m ON m.AD_Message_ID=n.AD_Message_ID WHERE n.AD_Table_ID=? AND n.Record_ID=? AND n.Created>=?", null)) {
					ps.setInt(1, tid); ps.setInt(2, id); ps.setTimestamp(3, new Timestamp(t0 - 1000));
					try (ResultSet rs = ps.executeQuery()) { while (rs.next()) notes.put(new JSONObject().put("noteId", rs.getInt(1)).put("msg", rs.getString(2)).put("text", rs.getString(3)).put("reference", rs.getString(4)).put("user", rs.getInt(5)).put("client", rs.getInt(6)).put("org", rs.getInt(7)).put("processed", rs.getString(8))); }
				}
				for (int k = 0; k < notes.length(); k++) DB.executeUpdateEx("DELETE FROM AD_Note WHERE AD_Note_ID=?", new Object[] { notes.getJSONObject(k).getInt("noteId") }, null);
				o.put("notes", notes);
			} finally {
				trx.rollback();
				trx.close();
			}
			out.put(o);
		}
		return new JSONObject().put("ok", true).put("docs", out);
	}


	// §ARCAPC (ERP_FRIENDLY_OPS_LENS.md §51): the REAL InvoiceCreateCreditMemo.credit() body (org.idempiere.process) + processIt(CO) + DocManager.postDocument for each source invoice,
	//   all inside one rolled-back trx - the pilot holds no ARC/APC fixture, this makes one per shared ARI/API and returns its header, lines and Fact_Acct. Nothing is committed.
	private static JSONObject creditmemo(Properties ctx, JSONObject req) throws Exception {
		JSONArray out = new JSONArray(), ids = req.getJSONArray("ids");
		for (int i = 0; i < ids.length(); i++) {
			int id = ids.getInt(i);
			String trxName = Trx.createTrxName("CreditMemoProbe");
			Trx trx = Trx.get(trxName, true);
			JSONObject o = new JSONObject().put("id", id);
			try {
				MInvoice inv = new MInvoice(ctx, id, trxName);
				boolean so = inv.isSOTrx();
				int dt = DB.getSQLValue(trxName, "SELECT MIN(C_DocType_ID) FROM C_DocType WHERE AD_Client_ID=? AND DocBaseType=? AND IsActive='Y'", inv.getAD_Client_ID(), so ? "ARC" : "APC");
				Timestamp d = req.has("date") ? Timestamp.valueOf(req.getString("date") + " 00:00:00") : inv.getDateInvoiced();
				MInvoice cm = MInvoice.copyFrom(inv, d, d, dt, so, false, trxName, true);
				if (cm == null) throw new IllegalStateException("copyFrom null");
				MInvoiceLine[] oLines = inv.getLines(false), rLines = cm.getLines(true);
				for (int k = 0; k < rLines.length; k++) {
					MInvoiceLine r = rLines[k], l = oLines[k];
					r.setQtyEntered(l.getQtyEntered()); r.setQtyInvoiced(l.getQtyInvoiced()); r.setLineNetAmt(l.getLineNetAmt()); r.setTaxAmt(l.getTaxAmt()); r.setLineTotalAmt(l.getLineTotalAmt());
					r.setPriceActual(l.getPriceActual()); r.setPriceList(l.getPriceList()); r.setPriceLimit(l.getPriceLimit()); r.setPriceEntered(l.getPriceEntered());
					r.setC_UOM_ID(l.getC_UOM_ID()); r.setM_AttributeSetInstance_ID(l.getM_AttributeSetInstance_ID()); r.saveEx(trxName);
				}
				if (MInvoice.PAYMENTRULE_Cash.equals(cm.getPaymentRule())) cm.setPaymentRule(MInvoice.PAYMENTRULE_OnCredit);
				cm.setC_Order_ID(inv.getC_Order_ID()); cm.setPOReference(inv.getDocumentNo()); cm.setRelatedInvoice_ID(inv.getC_Invoice_ID()); cm.saveEx(trxName);
				boolean done = cm.processIt(DocAction.ACTION_Complete); cm.saveEx(trxName);
				o.put("creditMemoId", cm.getC_Invoice_ID()).put("docType", dt).put("docStatus", cm.getDocStatus()).put("processMsg", cm.getProcessMsg() == null ? JSONObject.NULL : cm.getProcessMsg()).put("completed", done);
				JSONObject h = new JSONObject();
				for (String c : new String[] { "C_BPartner_ID", "C_BPartner_Location_ID", "C_Currency_ID", "C_PaymentTerm_ID", "PaymentRule", "M_PriceList_ID", "TotalLines", "GrandTotal", "IsSOTrx", "IsTaxIncluded", "ChargeAmt", "C_Charge_ID", "C_ConversionType_ID", "DateInvoiced", "DateAcct" })
					h.put(c, toJson(cm.get_Value(c)));
				o.put("header", h);
				JSONArray ls = new JSONArray();
				for (MInvoiceLine r : cm.getLines(true)) ls.put(new JSONObject().put("line", r.getLine()).put("product", r.getM_Product_ID()).put("charge", r.getC_Charge_ID()).put("qty", toJson(r.getQtyInvoiced())).put("net", toJson(r.getLineNetAmt())).put("tax", r.getC_Tax_ID()));
				o.put("lines", ls);
				JSONArray psa = new JSONArray();
				try (PreparedStatement ps = DB.prepareStatement("SELECT DueAmt, DiscountAmt, DueDate, DiscountDate, IsValid FROM C_InvoicePaySchedule WHERE C_Invoice_ID=? ORDER BY DueDate, C_InvoicePaySchedule_ID", trxName)) {
					ps.setInt(1, cm.getC_Invoice_ID());
					try (ResultSet rs = ps.executeQuery()) { while (rs.next()) psa.put(new JSONObject().put("due", rs.getBigDecimal(1).toPlainString()).put("disc", rs.getBigDecimal(2).toPlainString()).put("dueDate", String.valueOf(rs.getTimestamp(3)).substring(0, 10)).put("discDate", String.valueOf(rs.getTimestamp(4)).substring(0, 10)).put("valid", rs.getString(5))); }
				}
				o.put("paySchedule", psa).put("payScheduleValid", String.valueOf(DB.getSQLValueString(trxName, "SELECT IsPayScheduleValid FROM C_Invoice WHERE C_Invoice_ID=?", cm.getC_Invoice_ID())));
				if (done) {
					org.compiere.model.MAcctSchema[] ass = org.compiere.model.MAcctSchema.getClientAcctSchema(ctx, cm.getAD_Client_ID());
					String err;
					try { err = org.compiere.acct.DocManager.postDocument(ass, MInvoice.Table_ID, cm.getC_Invoice_ID(), true, true, trxName); }
					catch (Throwable e) { err = "EXC " + e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()); }
					o.put("error", err == null ? JSONObject.NULL : err);
					o.put("posted", String.valueOf(DB.getSQLValueString(trxName, "SELECT Posted FROM C_Invoice WHERE C_Invoice_ID=?", cm.getC_Invoice_ID())));
					JSONArray fa = new JSONArray();
					try (PreparedStatement ps = DB.prepareStatement("SELECT C_AcctSchema_ID, Account_ID, AmtSourceDr, AmtSourceCr, AmtAcctDr, AmtAcctCr, Qty, M_Product_ID, Line_ID FROM Fact_Acct WHERE AD_Table_ID=? AND Record_ID=?", trxName)) {
						ps.setInt(1, MInvoice.Table_ID); ps.setInt(2, cm.getC_Invoice_ID());
						try (ResultSet rs = ps.executeQuery()) { while (rs.next()) fa.put(new JSONObject().put("s", rs.getInt(1)).put("a", rs.getInt(2)).put("sdr", rs.getBigDecimal(3).toPlainString()).put("scr", rs.getBigDecimal(4).toPlainString()).put("dr", rs.getBigDecimal(5).toPlainString()).put("cr", rs.getBigDecimal(6).toPlainString()).put("qty", rs.getBigDecimal(7) == null ? "0" : rs.getBigDecimal(7).toPlainString()).put("p", rs.getInt(8)).put("l", rs.getInt(9))); }
					}
					o.put("factRows", fa);
				}
			} catch (Throwable e) {
				o.put("exception", e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()));
			} finally {
				trx.rollback();
				trx.close();
			}
			out.put(o);
		}
		return new JSONObject().put("ok", true).put("docs", out);
	}


	// §PACKIN-OVERRIDE (bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.8 LG10): the body of org.adempiere.pipo2.PackInProcess.doIt :76-150 without the attachment
	//   step - the 2Pack zip is given by path; an AD_Package_Imp_Proc row is made as the Pack In window makes it (Name, AD_Override_Dict); PackIn.importXML with
	//   setUpdateDictionary(AD_Override_Dict) :123-140; committed like the process (commitEx). req: zip, name, version, overrideDict (Y/N).
	private static JSONObject packin(Properties ctx, JSONObject req) throws Exception {
		File zip = new File(req.getString("zip"));
		File target = new File(System.getProperty("java.io.tmpdir"), "oracle_packin_" + System.currentTimeMillis());
		target.mkdirs();
		String parentDir = org.adempiere.pipo2.Zipper.getParentDir(zip);
		org.adempiere.pipo2.Zipper.unpackFile(zip, target);
		String pkgDir = target.getPath() + File.separator + parentDir + File.separator;
		String dictFile = pkgDir + "dict" + File.separator + "PackOut.xml";
		boolean override = "Y".equals(req.optString("overrideDict", "N"));
		String trxName = Trx.createTrxName("OraclePackIn");
		Trx trx = Trx.get(trxName, true);
		JSONObject o = new JSONObject();
		try {
			X_AD_Package_Imp_Proc proc = new X_AD_Package_Imp_Proc(ctx, 0, null);   // saved + committed first, as the window does; PackInProcess.doIt :78 reads it out of trx
			proc.setName(req.getString("name"));
			proc.setAD_Override_Dict(override);
			proc.setAD_Package_Source_Type("File");   // the window default (AD_Column.DefaultValue 'File', list 50005)
			proc.saveEx();
			org.adempiere.pipo2.PackIn packIn = new org.adempiere.pipo2.PackIn();
			packIn.setPackageDirectory(pkgDir);
			packIn.setPackageName(req.getString("name"));
			packIn.setPackageVersion(req.getString("version"));
			packIn.setUpdateDictionary(override);
			packIn.getNotifier().setFileName(zip.getName());
			packIn.setAD_Package_Imp_Proc(proc);
			String msg = packIn.importXML(dictFile, ctx, trxName);
			proc.setDateProcessed(new java.sql.Timestamp(System.currentTimeMillis()));
			proc.setP_Msg(msg);
			proc.saveEx();
			trx.commit(true);
			o.put("ok", true).put("msg", msg).put("success", packIn.isSuccess()).put("procId", proc.getAD_Package_Imp_Proc_ID());
		} catch (Throwable e) {
			trx.rollback();
			o.put("ok", false).put("exception", e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()));
		} finally {
			trx.close();
		}
		System.out.println("§PACKIN-OVERRIDE " + o.toString());
		return o;
	}

	// §MAKEDOC (ERP_FRIENDLY_OPS_LENS.md §54): a fixture document built through the REAL model classes inside one rolled-back trx - header PO + line POs (MTable.getPO, set_ValueOfColumn),
	//   DocAction (processIt) on the header, then the rows of the asked queries (SQL with ? = the new header id), and a rollback. The twin builds the same document with the same field values.
	private static JSONObject makedoc(Properties ctx, JSONObject req) throws Exception {
		String trxName = Trx.createTrxName("MakeDocProbe");
		Trx trx = Trx.get(trxName, true);
		JSONObject o = new JSONObject();
		try {
			JSONObject h = req.getJSONObject("header");
			PO hdr = MTable.get(ctx, h.getString("table")).getPO(0, trxName);
			JSONObject hf = h.getJSONObject("fields");
			for (String k : hf.keySet()) hdr.set_ValueOfColumn(k, hf.get(k) == JSONObject.NULL ? null : fromPlain(hdr, k, hf.get(k)));
			hdr.saveEx();
			int id = hdr.get_ID();
			o.put("id", id);
			JSONArray ls = req.optJSONArray("lines");
			for (int i = 0; ls != null && i < ls.length(); i++) {
				JSONObject l = ls.getJSONObject(i);
				PO line = MTable.get(ctx, l.getString("table")).getPO(0, trxName);
				line.set_ValueOfColumn(l.getString("parentColumn"), id);
				JSONObject lf = l.getJSONObject("fields");
				for (String k : lf.keySet()) line.set_ValueOfColumn(k, lf.get(k) == JSONObject.NULL ? null : fromPlain(line, k, lf.get(k)));
				line.saveEx();
			}
			hdr.load(trxName);
			if (req.has("action")) {
				org.compiere.process.DocAction da = (org.compiere.process.DocAction) hdr;
				boolean ok = da.processIt(req.getString("action"));
				hdr.saveEx();
				o.put("processed", ok).put("docStatus", da.getDocStatus()).put("processMsg", da.getProcessMsg() == null ? JSONObject.NULL : da.getProcessMsg());
			}
			// §MAKEDOC-ACTIONS (LIBERO_DD_SPEC.md §5): `actions` = a list of doc actions applied in turn to the SAME document, each on a freshly loaded PO (a UI / WebService round trip);
			//   `queriesEach` = the asked rows are returned after EVERY step too (steps[i].rows). A step that throws ends the list and is returned as steps[i].exception.
			JSONObject qs = req.optJSONObject("queries");
			if (qs != null && req.optBoolean("queriesBefore")) o.put("rowsBefore", runQueries(qs, id, trxName));   // the state before the first action (the document just built)
			JSONArray acts = req.optJSONArray("actions"), steps = new JSONArray();
			for (int i = 0; acts != null && i < acts.length(); i++) {
				JSONObject st = new JSONObject();
				st.put("action", acts.optJSONObject(i) != null ? "set" : acts.getString(i));
				try {
					PO cur = MTable.get(ctx, h.getString("table")).getPO(id, trxName);
					JSONObject setObj = acts.optJSONObject(i);
					if (setObj != null && setObj.has("on")) {   // {"on":{"table":T,"idSql":"SELECT .. ?"},"action":"VO"} = a doc action on a document the header GAVE RISE TO (? = the header id), e.g. the works order a sales order made (FILM_CIVILWORKS_ERP_LIBERO.md §14.11)
						JSONObject on = setObj.getJSONObject("on");
						int did = DB.getSQLValueEx(trxName, on.getString("idSql"), id);
						st.put("action", setObj.getString("action")).put("on", on.getString("table")).put("onId", did);
						if (did <= 0) throw new IllegalStateException("no " + on.getString("table") + " found for the header");
						PO d = MTable.get(ctx, on.getString("table")).getPO(did, trxName);
						org.compiere.process.DocAction dda = (org.compiere.process.DocAction) d;
						boolean dok = dda.processIt(setObj.getString("action"));
						d.saveEx();
						st.put("processed", dok).put("docStatus", dda.getDocStatus()).put("processMsg", dda.getProcessMsg() == null ? JSONObject.NULL : dda.getProcessMsg());
						if (qs != null && req.optBoolean("queriesEach")) st.put("rows", runQueries(qs, id, trxName));
						steps.put(st);
						continue;
					}
					if (setObj != null) {   // {"set":{"Col":v,..}} = an edit of the header (a window save), not a doc action
						st.put("action", "set");
						JSONObject sf = setObj.getJSONObject("set");
						for (String k : sf.keySet()) cur.set_ValueOfColumn(k, sf.get(k) == JSONObject.NULL ? null : fromPlain(cur, k, sf.get(k)));
						cur.saveEx();
						st.put("processed", true);
						if (qs != null && req.optBoolean("queriesEach")) st.put("rows", runQueries(qs, id, trxName));
						steps.put(st);
						continue;
					}
					org.compiere.process.DocAction da = (org.compiere.process.DocAction) cur;
					if (req.optBoolean("noPost")) cur.set_Attribute(org.compiere.process.DocumentEngine.DOCUMENT_POST_IMMEDIATE_AFTER_COMPLETE, Boolean.FALSE);   // the sanctioned switch (DocumentEngine.processIt: postNow=false) - the twin side is env.noPost
					boolean ok = da.processIt(acts.getString(i));
					cur.saveEx();
					st.put("processed", ok).put("docStatus", da.getDocStatus()).put("processMsg", da.getProcessMsg() == null ? JSONObject.NULL : da.getProcessMsg());
				} catch (Throwable e) {
					st.put("exception", e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()));
				}
				if (qs != null && req.optBoolean("queriesEach")) st.put("rows", runQueries(qs, id, trxName));
				steps.put(st);
				if (st.has("exception")) break;
			}
			if (acts != null) o.put("steps", steps);
			JSONObject res = qs == null ? new JSONObject() : runQueries(qs, id, trxName);
			o.put("rows", res);
			JSONArray pj = req.optJSONArray("post"), pr = new JSONArray();   // §G5: post:[{table, idSql}] = documents made in THIS trx, posted in it (idSql: ? = the header id): rows a statement outside the trx cannot see
			for (int i = 0; pj != null && i < pj.length(); i++) {
				String pt = pj.getJSONObject(i).getString("table"); int pid = DB.getSQLValueEx(trxName, pj.getJSONObject(i).getString("idSql"), id);
				JSONObject po = new JSONObject().put("table", pt).put("id", pid);
				if (pid > 0) postInTrx(ctx, req, pt, MTable.getTable_ID(pt), pid, trxName, po);
				pr.put(po);
			}
			if (pj != null) o.put("post", pr);
		} catch (Throwable e) {
			o.put("exception", e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()));
		} finally {
			trx.rollback();
			trx.close();
		}
		return new JSONObject().put("ok", true).put("doc", o);
	}
	// §MFGCHAIN (bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.5 (g), 2026-12-19): a Libero works order WORKED inside ONE rolled-back trx, through Libero's own static entry points
	//   (reflection on the bundle's classes, found from the PO the model factory returns): fixture SQL -> cache reset -> PP_Order saved (+ completed) -> steps in turn:
	//   activity = MPPCostCollector.createCollector(type 160, the node's resource), issue = MPPOrder.createIssue per stocked BOM line with an open qty (getStorages, forceIssue false),
	//   receipt = MPPOrder.createReceipt, close = processIt(CL). Each step reports ok or its exception; the asked queries (? = the order id) run at the end; rollback + a full cache reset.
	private static JSONObject mfgchain(Properties ctx, JSONObject req) throws Exception {
		String trxName = Trx.createTrxName("MfgChainProbe");
		Trx trx = Trx.get(trxName, true);
		JSONObject o = new JSONObject(); JSONArray steps = new JSONArray();
		try {
			JSONArray fx = req.optJSONArray("fixtureSql");
			for (int i = 0; fx != null && i < fx.length(); i++) DB.executeUpdateEx(fx.getString(i), trxName);
			CacheMgt.get().reset();
			JSONObject of = req.getJSONObject("order").getJSONObject("fields");
			PO ord = MTable.get(ctx, "PP_Order").getPO(0, trxName);
			for (String k : of.keySet()) ord.set_ValueOfColumn(k, of.get(k) == JSONObject.NULL ? null : fromPlain(ord, k, of.get(k)));
			ord.saveEx();
			int id = ord.get_ID(); o.put("id", id);
			Class<?> oc = ord.getClass(); ClassLoader cl = oc.getClassLoader();
			Class<?> ccc = cl.loadClass("org.libero.model.MPPCostCollector");
			java.lang.reflect.Method mCC = ccc.getMethod("createCollector", oc, int.class, int.class, int.class, int.class, int.class, int.class, int.class, String.class, Timestamp.class, BigDecimal.class, BigDecimal.class, BigDecimal.class, int.class, BigDecimal.class);
			java.lang.reflect.Method mIssue = oc.getMethod("createIssue", oc, int.class, Timestamp.class, BigDecimal.class, BigDecimal.class, BigDecimal.class, MStorageOnHand[].class, boolean.class);
			java.lang.reflect.Method mStor = oc.getMethod("getStorages", Properties.class, int.class, int.class, int.class, Timestamp.class, String.class);
			java.lang.reflect.Method mRec = oc.getMethod("createReceipt", oc, Timestamp.class, BigDecimal.class, BigDecimal.class, BigDecimal.class, BigDecimal.class, int.class, int.class);
			if (req.optBoolean("complete")) {
				PO cur = MTable.get(ctx, "PP_Order").getPO(id, trxName); cur.set_ValueOfColumn("DocAction", "CO");
				DocAction da = (DocAction) cur; boolean ok = da.processIt("CO"); cur.saveEx();
				o.put("complete", new JSONObject().put("ok", ok).put("docStatus", da.getDocStatus()).put("processMsg", da.getProcessMsg() == null ? JSONObject.NULL : da.getProcessMsg()));
			}
			JSONArray st = req.optJSONArray("steps");
			int mcc = MDocType.getDocType(MDocType.DOCBASETYPE_ManufacturingCostCollector);
			for (int i = 0; st != null && i < st.length(); i++) {
				JSONObject s0 = st.getJSONObject(i), r = new JSONObject(); String kind = s0.getString("kind"); r.put("kind", kind);
				try {
					PO cur = MTable.get(ctx, "PP_Order").getPO(id, trxName);
					Timestamp ts = s0.has("date") ? Timestamp.valueOf(s0.getString("date")) : null;
					int loc = s0.optInt("locator", 0), wh = cur.get_ValueAsInt("M_Warehouse_ID");
					if ("activity".equals(kind)) {
						int node = DB.getSQLValueEx(trxName, "SELECT PP_Order_Node_ID FROM PP_Order_Node WHERE PP_Order_ID=? AND Value=?", id, s0.getString("node"));
						int res = DB.getSQLValueEx(trxName, "SELECT S_Resource_ID FROM PP_Order_Node WHERE PP_Order_Node_ID=?", node);
						Object cc = mCC.invoke(null, cur, cur.get_ValueAsInt("M_Product_ID"), loc, 0, res, 0, node, mcc, "160", ts, new BigDecimal(s0.get("qty").toString()), BigDecimal.ZERO, BigDecimal.ZERO, s0.optInt("setup", 0), new BigDecimal(s0.opt("duration") == null ? "0" : s0.get("duration").toString()));
						r.put("collector", ((PO) cc).get_ID());
					} else if ("issue".equals(kind)) {
						JSONArray done = new JSONArray();
						try (PreparedStatement ps = DB.prepareStatement("SELECT PP_Order_BOMLine_ID, M_Product_ID, QtyRequiered - QtyDelivered, M_AttributeSetInstance_ID FROM PP_Order_BOMLine WHERE PP_Order_ID=? ORDER BY Line", trxName)) {
							ps.setInt(1, id); java.util.List<Object[]> ls = new java.util.ArrayList<>();
							try (ResultSet rs = ps.executeQuery()) { while (rs.next()) ls.add(new Object[] { rs.getInt(1), rs.getInt(2), rs.getBigDecimal(3), rs.getInt(4) }); }
							for (Object[] l : ls) {
								MProduct p = MProduct.get(ctx, (Integer) l[1]); BigDecimal open = (BigDecimal) l[2];
								if (!p.isStocked() || open.signum() <= 0) { done.put(new JSONArray().put(l[0]).put("skipped")); continue; }
								MStorageOnHand[] sto = (MStorageOnHand[]) mStor.invoke(null, ctx, (Integer) l[1], wh, (Integer) l[3], ts, trxName);
								mIssue.invoke(null, cur, (Integer) l[0], ts, open, BigDecimal.ZERO, BigDecimal.ZERO, sto, false);
								done.put(new JSONArray().put(l[0]).put(open.toPlainString()));
								cur = MTable.get(ctx, "PP_Order").getPO(id, trxName);
							}
						}
						r.put("lines", done);
					} else if ("receipt".equals(kind)) {
						mRec.invoke(null, cur, ts, (BigDecimal) cur.get_Value("QtyDelivered"), new BigDecimal(s0.get("qty").toString()), BigDecimal.ZERO, BigDecimal.ZERO, loc, 0);
					} else if ("close".equals(kind)) {
						cur.set_ValueOfColumn("DocAction", "CL"); DocAction da = (DocAction) cur; boolean ok = da.processIt("CL"); cur.saveEx();
						r.put("processed", ok).put("docStatus", da.getDocStatus()).put("processMsg", da.getProcessMsg() == null ? JSONObject.NULL : da.getProcessMsg());
					} else throw new IllegalArgumentException("unknown step kind " + kind);
					r.put("ok", true);
				} catch (Throwable e) {
					Throwable c = e instanceof java.lang.reflect.InvocationTargetException && e.getCause() != null ? e.getCause() : e;
					JSONArray at = new JSONArray(); StackTraceElement[] fr = c.getStackTrace(); for (int f = 0; f < Math.min(14, fr.length); f++) at.put(fr[f].toString());
					r.put("ok", false).put("exception", c.getClass().getSimpleName() + ": " + String.valueOf(c.getMessage())).put("at", at);
				}
				steps.put(r);
				if (!r.optBoolean("ok")) break;
			}
			o.put("steps", steps);
			JSONObject qs = req.optJSONObject("queries");
			o.put("rows", qs == null ? new JSONObject() : runQueries(qs, id, trxName));
		} catch (Throwable e) {
			Throwable c = e instanceof java.lang.reflect.InvocationTargetException && e.getCause() != null ? e.getCause() : e;
			o.put("exception", c.getClass().getSimpleName() + ": " + String.valueOf(c.getMessage())).put("steps", steps);
		} finally {
			trx.rollback();
			trx.close();
			CacheMgt.get().reset();
		}
		System.out.println("§MFGCHAIN id=" + o.opt("id") + " steps=" + steps.length());
		return new JSONObject().put("ok", true).put("doc", o);
	}
	// §VALIDACTIONS (LIBERO_DD_SPEC.md §5 D9): DocumentEngine.getValidActions for one table over a list of DocStatus values (period open + back-date allowed), the REAL static method.
	private static JSONObject validactions(Properties ctx, JSONObject req) throws Exception {
		int tableId = MTable.getTable_ID(req.getString("table"));
		JSONObject out = new JSONObject();
		JSONArray sts = req.getJSONArray("statuses");
		for (int i = 0; i < sts.length(); i++) {
			String[] options = new String[20], docAction = new String[1];
			int n = org.compiere.process.DocumentEngine.getValidActions(sts.getString(i), "N", null, req.optString("isSOTrx", "N"), tableId, docAction, options, true, true, MTable.get(ctx, req.getString("table")).getPO(0, null));
			JSONArray a = new JSONArray();
			for (int k = 0; k < n; k++) a.put(options[k]);
			out.put(sts.getString(i), a);
		}
		return new JSONObject().put("ok", true).put("tableId", tableId).put("actions", out);
	}
	private static JSONObject runQueries(JSONObject qs, int id, String trxName) throws Exception {
		JSONObject res = new JSONObject();
		for (String name : qs.keySet()) {
			JSONArray rows = new JSONArray();
			try (PreparedStatement ps = DB.prepareStatement(qs.getString(name), trxName)) {
				ps.setInt(1, id);
				try (ResultSet rs = ps.executeQuery()) { ResultSetMetaData md = rs.getMetaData(); while (rs.next()) { JSONObject r = new JSONObject(); for (int c = 1; c <= md.getColumnCount(); c++) r.put(md.getColumnLabel(c).toLowerCase(), toJson(rs.getObject(c))); rows.put(r); } }
			}
			res.put(name, rows);
		}
		return res;
	}
	private static Object fromPlain(PO po, String col, Object v) {
		int idx = po.get_ColumnIndex(col);
		Class<?> c = idx >= 0 ? POInfo.getPOInfo(po.getCtx(), po.get_Table_ID()).getColumnClass(idx) : null;
		if (c == Integer.class) return Integer.valueOf(v.toString());
		if (c == BigDecimal.class) return new BigDecimal(v.toString());
		if (c == Timestamp.class) return Timestamp.valueOf(v.toString().length() == 10 ? v + " 00:00:00" : v.toString());
		if (c == Boolean.class) return "Y".equals(v.toString()) || "true".equals(v.toString());
		return v.toString();
	}

	private static JSONObject ctxDump(Properties ctx) {
		JSONObject o = new JSONObject();
		for (String k : ctx.stringPropertyNames()) o.put(k, ctx.getProperty(k));
		return new JSONObject().put("ok", true).put("ctx", o);
	}

	private static final SimpleDateFormat TS = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
	static Object toJson(Object v) {
		if (v == null) return JSONObject.NULL;
		if (v instanceof BigDecimal) return ((BigDecimal) v).toPlainString();
		if (v instanceof Timestamp) return TS.format((Timestamp) v);
		if (v instanceof java.util.Date) return TS.format((java.util.Date) v);
		if (v instanceof Boolean) return ((Boolean) v) ? "Y" : "N";
		if (v instanceof Integer || v instanceof Long) return v;
		return v.toString();
	}
	static Object fromJson(GridField f, Object v) {
		if (v == null || v == JSONObject.NULL) return null;
		int dt = f.getDisplayType();
		String s = v.toString();
		if (dt == DisplayType.YesNo) return Boolean.valueOf("Y".equals(s) || "true".equals(s));
		if (DisplayType.isID(dt) || dt == DisplayType.Integer) return s.length() == 0 ? null : Integer.valueOf(new BigDecimal(s).intValue());
		if (DisplayType.isNumeric(dt)) return s.length() == 0 ? null : new BigDecimal(s);
		if (DisplayType.isDate(dt)) return s.length() == 0 ? null : Timestamp.valueOf(s.length() == 10 ? s + " 00:00:00" : s);
		return s;
	}
	static JSONObject snapshot(GridTab t) {
		JSONObject o = new JSONObject();
		for (GridField f : t.getFields()) o.put(f.getColumnName(), toJson(f.getValue()));
		return o;
	}

	// lookupMiss — the editable lookup fields whose current Integer value is NOT in the refreshed, validated list: exactly the
	// fields WTableDirEditor.setValue would reset to null (lookup.refresh() → refreshList, value not selected → setValue(null)).
	// MLookup.getData(mandatory, onlyValidated=true, onlyActive=true, temporary=false, shortlist) is the list the editor shows.
	static JSONArray lookupMiss(GridTab t) {
		JSONArray miss = new JSONArray();
		for (GridField f : t.getFields()) {
			try {
				int dtp = f.getDisplayType();   // combo editors only (WTableDirEditor): Table/TableDir/List — a Search field uses WSearchEditor, its MLookup holds no full list
				if (!f.isDisplayed() || f.isReadOnly() || !(dtp == DisplayType.Table || dtp == DisplayType.TableDir || dtp == DisplayType.List)) continue;
				Object v = f.getValue();
				if (!(v instanceof Integer)) continue;
				Lookup lk = f.getLookup();
				if (!(lk instanceof MLookup)) continue;
				MLookup ml = (MLookup) lk;
				ml.refresh();
				boolean in = false;
				for (Object o : ml.getData(f.isMandatory(false), true, true, false, ml.isShortList()))
					if (o instanceof KeyNamePair && ((KeyNamePair) o).getKey() == ((Integer) v).intValue()) { in = true; break; }
				if (!in) miss.put(f.getColumnName());
			} catch (Exception e) { /* a lookup that cannot load is not judged */ }
		}
		return miss;
	}

	private JSONObject callout(Properties ctx, JSONObject req) throws Exception {
		int windowNo = ++windowSeq;
		GridWindow gw = GridWindow.get(ctx, windowNo, req.getInt("window"));
		if (gw == null) throw new IllegalArgumentException("no window " + req.get("window"));
		JSONArray parents = req.optJSONArray("parents");
		if (parents != null) for (int i = 0; i < parents.length(); i++) {
			JSONObject p = parents.getJSONObject(i);
			int ti = p.getInt("tab");
			gw.initTab(ti);
			GridTab pt = gw.getTab(ti);
			pt.setQuery(MQuery.getEqualQuery(pt.getKeyColumnName(), p.getInt("id")));
			pt.query(false);
			if (pt.getRowCount() < 1) throw new IllegalArgumentException("parent tab " + ti + " row " + p.get("id") + " not found");
			pt.setCurrentRow(0, true);
		}
		int ti = req.getInt("tab");
		gw.initTab(ti);
		final GridTab t = gw.getTab(ti);
		final JSONArray trace = new JSONArray();
		final JSONArray msgs = new JSONArray();
		// ADTabpanel.dataStatusChanged:1692-1712 — the UI's cascade, headless.
		t.addDataStatusListener(new DataStatusListener() {
			public void dataStatusChanged(DataStatusEvent e) {
				if (e.isInitEdit()) return;
				int col = e.getChangedColumn();
				if (col < 0) return;
				GridField mField = t.getField(col);
				if (mField != null && (mField.getCallout().length() > 0
						|| Core.findCallout(t.getTableName(), mField.getColumnName()).size() > 0
						|| t.hasDependants(mField.getColumnName()))) {
					trace.put(mField.getColumnName() + "=" + toJson(mField.getValue()));
					String msg = t.processFieldChange(mField);
					if (msg != null && msg.length() > 0) msgs.put(mField.getColumnName() + ":" + msg);
				}
			}
		});
		JSONObject out = new JSONObject().put("ok", true).put("windowNo", windowNo).put("table", t.getTableName());
		if (req.has("id")) {
			t.setQuery(MQuery.getEqualQuery(t.getKeyColumnName(), req.getInt("id")));
			t.query(false);
			if (t.getRowCount() < 1) throw new IllegalArgumentException("row " + req.get("id") + " not found");
			t.setCurrentRow(0, true);
			out.put("afterOpen", snapshot(t));
		} else {
			// openQuery (opt-in): the window opens on its tab query (newest row current), as ZK does, so the window
			// context (e.g. IsSOTrx from AD_Window) is not wiped by an empty current row before New.
			boolean openQuery = req.optBoolean("openQuery", false);
			if (!t.isDetail() && !openQuery) { MQuery q = new MQuery(t.getTableName()); q.addRestriction("1=2"); t.setQuery(q); }
			if (openQuery && !t.isDetail()) { t.query(false, 0, 1); if (t.getRowCount() > 0) { t.setCurrentRow(0, true); out.put("currentBeforeNew", snapshot(t)); } }
			else t.query(false);
			boolean ok = t.dataNew(false);
			out.put("dataNew", ok);
			out.put("afterNew", snapshot(t));
			out.put("newTrace", new JSONArray(trace.toList()));
			JSONObject cn = new JSONObject();                   // window context right after New (incl. keys the dataNew callout fan set)
			String pre0 = windowNo + "|";
			for (String k : ctx.stringPropertyNames()) if (k.startsWith(pre0)) cn.put(k.substring(pre0.length()), ctx.getProperty(k));
			out.put("ctxAfterNew", cn);
		}
		JSONArray steps = req.optJSONArray("steps");
		JSONArray sOut = new JSONArray();
		if (steps != null) for (int i = 0; i < steps.length(); i++) {
			JSONObject st = steps.getJSONObject(i);
			while (trace.length() > 0) trace.remove(0);
			while (msgs.length() > 0) msgs.remove(0);
			GridField f = t.getField(st.getString("set"));
			if (f == null) { sOut.put(new JSONObject().put("set", st.getString("set")).put("error", "NoField")); continue; }
			Object v = fromJson(f, st.opt("value"));
			String r = t.setValue(f, v);
			sOut.put(new JSONObject().put("set", f.getColumnName()).put("value", toJson(v)).put("setResult", r)
					.put("msgs", new JSONArray(msgs.toList())).put("trace", new JSONArray(trace.toList())).put("fields", snapshot(t))
					.put("lookupMiss", req.optBoolean("lookupMiss", false) ? lookupMiss(t) : new JSONArray()));
		}
		out.put("steps", sOut);
		JSONObject cw = new JSONObject();
		String pre = windowNo + "|";
		for (String k : ctx.stringPropertyNames()) if (k.startsWith(pre)) cw.put(k.substring(pre.length()), ctx.getProperty(k));
		out.put("ctxWin", cw);
		t.dataIgnore();
		Env.clearWinContext(ctx, windowNo);
		return out;
	}

	private JSONObject process(Properties ctx, JSONObject req) throws Exception {
		int procId = req.getInt("process");
		MProcess proc = MProcess.get(ctx, procId);
		int recordId = req.optInt("recordId", 0);
		int tableId = req.optInt("tableId", 0);
		ProcessInfo pi = new ProcessInfo(proc.getName(), procId, tableId, recordId);
		pi.setAD_Client_ID(Env.getAD_Client_ID(ctx));
		pi.setAD_User_ID(Env.getAD_User_ID(ctx));
		pi.setClassName(proc.getClassname());
		MPInstance inst = new MPInstance(ctx, procId, tableId, recordId, null);
		inst.saveEx();
		pi.setAD_PInstance_ID(inst.getAD_PInstance_ID());
		JSONArray ps = req.optJSONArray("params");
		List<ProcessInfoParameter> list = new ArrayList<>();
		if (ps != null) for (int i = 0; i < ps.length(); i++) {
			JSONObject p = ps.getJSONObject(i);
			String ty = p.optString("type", "");
			if (ty.length() == 0) ty = paraType(procId, p.getString("name"));
			list.add(new ProcessInfoParameter(p.getString("name"), conv(p.opt("value"), ty), conv(p.opt("valueTo"), ty), null, null));
			// AD_PInstance_Para rows, as the UI writes them (ProcessParameterPanel.saveParameters)
			MPInstancePara para = new MPInstancePara(inst, (i + 1) * 10);
			para.setParameterName(p.getString("name"));
			Object v = conv(p.opt("value"), ty);
			if (v instanceof BigDecimal) para.setP_Number((BigDecimal) v);
			else if (v instanceof Integer) para.setP_Number(new BigDecimal((Integer) v));
			else if (v instanceof Timestamp) para.setP_Date((Timestamp) v);
			else if (v != null) para.setP_String(v.toString());
			para.saveEx();
		}
		// §CREATEFROM (ERP_FRIENDLY_OPS_LENS.md §43 P4): an Info Window process takes its rows from T_Selection / T_Selection_InfoWindow of this AD_PInstance_ID, exactly as the
		//   info window writes them on OK (InfoWindow.saveSelectionDetail): req.infoWindow = AD_InfoWindow_ID, req.selection = [{ColumnName: value, ...}] one object per picked row
		//   (ViewID = the row's AD_Table_ID column when given, else the info window's table; *_ID and Qty values go to Value_Number, others to Value_String).
		int iwId = req.optInt("infoWindow", 0);
		if (iwId > 0) {
			pi.setAD_InfoWindow_ID(iwId);
			JSONArray sel = req.optJSONArray("selection");
			int tid = DB.getSQLValue(null, "SELECT AD_Table_ID FROM AD_InfoWindow WHERE AD_InfoWindow_ID=?", iwId);
			for (int i = 0; sel != null && i < sel.length(); i++) {
				JSONObject row = sel.getJSONObject(i);
				int tsId = row.has("T_Selection_ID") ? row.getInt("T_Selection_ID") : (i + 1);   // the row key (InfoPanel.getSaveKeys -> DB.createT_SelectionNewNP)
				DB.executeUpdateEx("INSERT INTO T_Selection (AD_PInstance_ID, T_Selection_ID, ViewID) VALUES (?,?,?)", new Object[] { inst.getAD_PInstance_ID(), tsId, String.valueOf(row.has("AD_Table_ID") ? row.getInt("AD_Table_ID") : tid) }, null);
				java.util.Iterator<String> it = row.keys();
				while (it.hasNext()) {
					String col = it.next(); Object val = row.get(col);
					if (val == JSONObject.NULL || "T_Selection_ID".equals(col)) continue;
					boolean num = col.toUpperCase().endsWith("_ID") || col.equalsIgnoreCase("Qty") || val instanceof Number;
					DB.executeUpdateEx("INSERT INTO T_Selection_InfoWindow (AD_PInstance_ID, T_Selection_ID, ColumnName, Value_String, Value_Number) VALUES (?,?,?,?,?)",
						new Object[] { inst.getAD_PInstance_ID(), tsId, col, num ? null : val.toString(), num ? new BigDecimal(val.toString()) : null }, null);
				}
			}
		}
		pi.setParameter(list.toArray(new ProcessInfoParameter[0]));
		Trx trx = Trx.get(Trx.createTrxName("oracle"), true);
		boolean ok;
		try {
			ok = ProcessUtil.startJavaProcess(ctx, pi, trx, true);
		} finally { trx.close(); }
		JSONArray logs = new JSONArray();
		ProcessInfoLog[] l = pi.getLogs();
		if (l != null) for (ProcessInfoLog x : l) logs.put(new JSONObject().put("id", x.getP_ID()).put("date", toJson(x.getP_Date())).put("number", toJson(x.getP_Number())).put("msg", x.getP_Msg() == null ? JSONObject.NULL : x.getP_Msg()));
		return new JSONObject().put("ok", ok && !pi.isError()).put("summary", pi.getSummary()).put("isError", pi.isError()).put("logs", logs).put("pinstance", inst.getAD_PInstance_ID()).put("classname", proc.getClassname());
	}
	// type from AD_Process_Para.AD_Reference_ID when the case gives none: date -> Timestamp, number/amount -> BigDecimal, ID/integer -> Integer
	static String paraType(int procId, String name) {
		int ref = DB.getSQLValue(null, "SELECT AD_Reference_ID FROM AD_Process_Para WHERE AD_Process_ID=? AND ColumnName=? AND IsActive='Y'", procId, name);
		if (ref <= 0) return "";
		if (org.compiere.util.DisplayType.isDate(ref)) return "date";
		if (ref == org.compiere.util.DisplayType.Integer || org.compiere.util.DisplayType.isID(ref)) return "int";
		if (org.compiere.util.DisplayType.isNumeric(ref)) return "num";
		return "";
	}
	static Object conv(Object v, String type) {
		if (v == null || v == JSONObject.NULL) return null;
		String s = v.toString();
		if ("int".equals(type)) return Integer.valueOf(s);
		if ("num".equals(type)) return new BigDecimal(s);
		if ("date".equals(type)) return Timestamp.valueOf(s.length() == 10 ? s + " 00:00:00" : s);
		if (v instanceof Integer) return v;
		return s;
	}

	private JSONObject sql(JSONObject req) throws Exception {
		String sql = req.getString("sql");
		if (!sql.trim().toLowerCase().startsWith("select")) throw new IllegalArgumentException("read-only");
		JSONArray rows = new JSONArray();
		try (PreparedStatement ps = DB.prepareStatement(sql, null); ResultSet rs = ps.executeQuery()) {
			ResultSetMetaData md = rs.getMetaData();
			while (rs.next()) {
				JSONObject r = new JSONObject();
				for (int i = 1; i <= md.getColumnCount(); i++) r.put(md.getColumnName(i).toLowerCase(), toJson(rs.getObject(i)));
				rows.put(r);
			}
		}
		return new JSONObject().put("ok", true).put("rows", rows);
	}
}
