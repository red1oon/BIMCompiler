// ⚠ DO NOT REMOVE — rvtmove (bim-compiler prompts/RVT_LANE.md §RVT-PLACEMENT, owner proof rule 2026-12-17). Read the log after EVERY run; exit 0 is not evidence.
// Applies record-body replacements through RvtIO's PUBLIC RvtWriter.Rewrite (no fork). SPEC.json: {"edits":[{"partition":46,"channel":102,"owner":20898,"block":0,"bodyFile":"/path/body.bin"}, ...]}
// usage: rvtmove SOURCE.rvt OUTPUT.rvt SPEC.json   (output in the SAME folder as the source: RvtIO refuses link-bearing files across folders)
using System.Text.Json;
using RvtIO;
if (args.Length != 3) { Console.Error.WriteLine("usage: rvtmove SOURCE.rvt OUTPUT.rvt SPEC.json"); return 2; }
var spec = JsonDocument.Parse(File.ReadAllText(args[2])).RootElement.GetProperty("edits");
var edits = new List<RvtPartitionRecordEdit>();
foreach (var e in spec.EnumerateArray())
    edits.Add(new RvtPartitionRecordEdit(e.GetProperty("partition").GetInt32(), e.GetProperty("channel").GetInt32(), e.GetProperty("owner").GetUInt64(),
        File.ReadAllBytes(e.GetProperty("bodyFile").GetString()!), e.TryGetProperty("block", out var b) ? b.GetInt32() : 0));
try
{
    var r = RvtWriter.Rewrite(args[0], args[1], new RvtWriteRequest { PartitionRecordEdits = edits });
    Console.WriteLine($"§RVTMOVE ok edits={edits.Count} output={Path.GetFileName(r.OutputPath)}");
    return 0;
}
catch (Exception ex) { Console.WriteLine($"§RVTMOVE refused {ex.GetType().Name}: {ex.Message}"); return 5; }
