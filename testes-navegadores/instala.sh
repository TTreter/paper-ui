#!/bin/bash
# Instala Firefox (conda-forge) e WebKitGTK (Ubuntu, mesmo motor do Safari) com os condutores para selenium. Cerca de 40 s.
mkdir -p /tmp/nav && cd /tmp/nav && pip install -q zstandard selenium
B=https://conda.anaconda.org/conda-forge/linux-64
for f in firefox-153.9.0esr-hee9eb32_0 geckodriver-0.37.1-hbf1d777_0; do
  mkdir -p $f; curl -s $B/$f.conda -o $f/a.conda; (cd $f && python3 -I -c "
import zipfile,zstandard,tarfile,io
z=zipfile.ZipFile('a.conda'); n=[x for x in z.namelist() if x.startswith('pkg-')][0]
tarfile.open(fileobj=io.BytesIO(zstandard.ZstdDecompressor().stream_reader(z.open(n)).read())).extractall('x',filter='data')")
done
apt-get update -qq; DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends webkit2gtk-driver xvfb
