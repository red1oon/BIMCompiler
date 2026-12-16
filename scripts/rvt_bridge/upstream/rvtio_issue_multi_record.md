Title: Parameter edits refuse elements whose record is stored in several partitions ("has more than one project record")

### What happens

`edit-parameters` (and `set-parameter`) refuse an element when its record occurs in more than one partition of a project saved in several increments:

```
rvtio edit-parameters model.rvt model.edited.rvt edits.json
error [unverified-parameter-storage]: Element <id> has more than one project record.
```

`edits.json` is a single Comments assignment, e.g. `[{"elementId":<id>,"parameterId":-1010106,"value":"x"}]`, on a window instance (a class the writer supports). The throw is in `ParameterWriter.cs` (`if (body is not null) throw Unverified($"Element {edit.ElementId} has more than one project record.")`).

- rvtio 0.8.0 (commit 14db78c), Linux x64, .NET 8 runtime
- Project saved by Revit 2025, local, not workshared, `save-as --check` reports save-as / paged-stream-rewrite / partition-record-rewrite supported
- Source and output in the same folder.

In that project, most of the window / door / wall elements we tried were refused for this reason. Projects that have been saved many times seem to hit it on most elements. The same edit on an element with one record succeeds, and the written copy passes `save-as --check`, an independent page-checksum check, and `rvtio diff` shows exactly one parameter change.

### Question

Since #32 the reader resolves the current copy from the file's increment table. Could the writer use the same resolution: edit only the current copy and leave the older copies untouched, or does Revit need every copy updated? We can't attach the file (confidential), but we can run a branch or a test build against it and report the outcome (accepted / refused and the check results), without sharing any model details.
