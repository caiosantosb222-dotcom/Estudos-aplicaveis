#!/bin/bash
# Reinstala skills e ferramentas usadas nos vídeos (rodar numa sessão nova)
set -e
T=$(mktemp -d); S=/root/.claude/skills; mkdir -p $S
cp -r /home/user/estudos-aplicaveis/skills/. $S/   # todas as skills salvas no repositório
(cd $S/reanimate/scripts 2>/dev/null && bun install >/dev/null 2>&1 || npm i >/dev/null 2>&1)
git clone -q --depth 1 https://github.com/greensock/gsap-skills $T/gsap && cp -r $T/gsap/skills/gsap-* $S/
git clone -q --depth 1 https://github.com/remotion-dev/skills $T/rem && cp -r $T/rem/skills/remotion-* $S/
git clone -q --depth 1 https://github.com/Vincentwei1021/video-shotcraft $S/video-shotcraft && rm -rf $S/video-shotcraft/.git
git clone -q --depth 1 https://github.com/OpenMontageInc/OpenMontage /home/user/OpenMontage
cd /home/user/OpenMontage && make setup && make install-dev
.venv/bin/pip install -q --index-url https://download.pytorch.org/whl/cpu torch torchaudio torchvision
.venv/bin/pip install -q diffusers transformers accelerate kokoro-onnx soundfile
pip install -q --break-system-packages kokoro-onnx soundfile transformers
pip install -q --break-system-packages --index-url https://download.pytorch.org/whl/cpu torch
git clone -q --depth 1 https://github.com/ggml-org/whisper.cpp $T/w && cd $T/w
cmake -B build -DCMAKE_BUILD_TYPE=Release && cmake --build build -j4
cp build/bin/whisper-cli /usr/local/bin/ && ln -sf /usr/local/bin/whisper-cli /usr/local/bin/whisper-cpp
cp -P build/src/libwhisper.so* build/ggml/src/libggml*.so* /usr/local/lib/ && ldconfig
(dockerd >/dev/null 2>&1 &)
cp /home/user/estudos-aplicaveis/CLAUDE-regras.md /home/user/CLAUDE.md
echo pronto
