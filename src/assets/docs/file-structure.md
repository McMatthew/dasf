#### 💾 DASF File Structure (.dasf)
A DASF file must strictly follow the structure below:

1. Version Header
   The first line of the document must contain the format identifier and version:
   ```
   DASF-01
   ```
    1. `DASF-`: Fixed format identifier.
    2. `01`: Current version (V01).
2. Request Block Structure
   From the second line onward, the file consists of a sequence of blocks, where each top-level key represents the path of a documented UDP request.

   Note: The whole document is NOT wrapped in JSON braces ({}). Request paths start directly as top-level properties.
   ```YAML
   DASF-01
   path/of/first/request:
   ... properties ...
   path/of/second/request:
   ... properties ...
   ```