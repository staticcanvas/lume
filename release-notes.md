### **FIXES**

- Fixed the "assets" to Int32 conversion error in tools/Get-ReleaseDownloads
  > Cause: chained indexing such as $versions[$version]['assets'] could receive an object array from PowerShell’s adapter, making
  > "assets" look like an array index.
