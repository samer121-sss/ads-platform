# LocalAI Setup Guide

Complete guide to install and configure LocalAI for MetaAds Platform.

## Quick Start (5 minutes)

### Option 1: Ollama (Recommended) ⭐

**macOS / Linux:**
```bash
curl -fsSL https://ollama.ai/install.sh | sh
ollama pull mistral
ollama serve
```

**Windows:**
1. Download from https://ollama.ai/download/windows
2. Install and run
3. Open terminal and run:
```bash
ollama pull mistral
ollama serve
```

When running, your LocalAI is available at: `http://localhost:11434/api/generate`

### Option 2: LM Studio

1. Download from https://lmstudio.ai
2. Install and run
3. Download a model (e.g., Mistral 7B)
4. Click "Start Server"
5. Server runs at: `http://localhost:1234/v1/chat/completions`

### Option 3: LocalAI Docker

```bash
docker pull localai/localai:v2
docker run -p 8000:8000 localai/localai:v2
```

Server runs at: `http://localhost:8000/v1/chat/completions`

### Option 4: Jan.ai

1. Download from https://jan.ai
2. Install and run
3. Download a model via UI
4. Start Local Server
5. Server runs at: `http://localhost:1337/v1/chat/completions`

## Recommended Models

### For Best Performance
- **Mistral 7B** (Recommended) - Good quality, fast
- **Neural Chat 7B** - Optimized for conversation
- **Llama 2 7B** - Solid all-arounder

### For CPU-only Systems
- **Phi 2.7B** - Lightweight, reasonable quality
- **Tiny Llama 1.1B** - Minimal requirements

### For GPU Systems (NVIDIA/AMD)
- **Mistral 7B** - Great balance
- **Neural Chat 13B** - Better quality
- **Llama 2 13B** - Strong performance

## How to Connect in MetaAds

1. **Open Settings** (⚙️ button in top right)
2. **Enter Endpoint:**
   - Ollama: `http://localhost:11434/api/generate`
   - LM Studio: `http://localhost:1234/v1/chat/completions`
   - LocalAI Docker: `http://localhost:8000/v1/chat/completions`
   - Jan.ai: `http://localhost:1337/v1/chat/completions`
3. **Enter Model Name:** (e.g., `mistral`)
4. **Click "Testing..."** to verify connection
5. **Click "Connect"** to save

## Verification

### Test Ollama Connection
```bash
curl http://localhost:11434/api/tags
```

Should return list of models.

### Test OpenAI-compatible API
```bash
curl -X POST http://localhost:1234/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "LM Studio Community/Mistral-7B-Instruct-v0.1-GGUF",
    "messages": [{"role": "user", "content": "Hello"}],
    "temperature": 0.7
  }'
```

## Troubleshooting

### "Connection Failed" Error

**Problem:** LocalAI service not running

**Solution:**
```bash
# For Ollama
ollama serve

# For LM Studio
# Click "Start Server" button in UI

# For Docker
docker ps  # Check if container is running
```

### Slow Response Times

**Problem:** Model is too large or system is underpowered

**Solution:**
1. Switch to smaller model (e.g., Mistral instead of Llama 13B)
2. Reduce `max_tokens` in LocalAI settings
3. Use GPU acceleration if available

### Out of Memory Error

**Problem:** Model too large for available RAM

**Solution:**
1. Close other applications
2. Switch to quantized model (GGML format)
3. Use smaller model (7B instead of 13B)

### "Endpoint Not Responding"

**Problem:** Wrong URL or port mismatch

**Solution:**
1. Verify port in appropriate service
2. Check firewall settings
3. Ensure service is actually running: `netstat -tlnp | grep :11434`

## Performance Tuning

### Faster Responses
```bash
# For Ollama - load model into memory
ollama run mistral

# Reduce token generation
# In MetaAds Settings, reduce max_tokens to 150
```

### Better Quality (Slower)
```bash
# Use larger model
ollama pull mistral:13b
```

### GPU Acceleration

**NVIDIA:**
```bash
# Requires CUDA
ollama pull mistral
CUDA_VISIBLE_DEVICES=0 ollama serve
```

**AMD (ROCm):**
```bash
# Linux with ROCm
docker run --device /dev/kfd --device /dev/dri \
  -p 11434:11434 \
  ollama/ollama:rocm
```

## Language Support

All 10 languages (English, Spanish, French, German, Chinese, Arabic, Portuguese, Turkish, Hindi, Russian) work with any LocalAI integration. Simply select your language in MetaAds and all prompts are sent in that language!

**Language-specific Tips:**
- **Chinese/Arabic:** May need larger model (13B) for better results
- **Low-resource languages:** Some smaller models work equally well
- **Code-mixed content:** Works best with larger models

## API Compatibility

### Ollama API Format
```javascript
POST http://localhost:11434/api/generate
{
  "model": "mistral",
  "prompt": "Your prompt here",
  "stream": false
}
```

### OpenAI-compatible Format
```javascript
POST http://localhost:8000/v1/chat/completions
{
  "model": "model-name",
  "messages": [
    {"role": "user", "content": "Your prompt"}
  ],
  "temperature": 0.7,
  "max_tokens": 300
}
```

MetaAds Platform supports both formats automatically!

## Advanced Configuration

### Custom Model Parameters

You can pass additional parameters to LocalAI through the extended API:

```javascript
{
  "model": "mistral",
  "prompt": "Generate marketin copy...",
  "temperature": 0.8,  // Higher = more creative (0-1)
  "top_p": 0.9,        // Nucleus sampling
  "top_k": 40,         // Top-k sampling
  "repeat_penalty": 1.1,
  "num_predict": 300   // Max tokens
}
```

### Using Multiple Models

In LM Studio or LocalAI, you can load multiple models simultaneously:

```bash
# Terminal 1
ollama serve --name "mistral" 

# Terminal 2 (different port)
ollama serve --port 11435  # Different instance
```

Then in MetaAds, switch between endpoints as needed.

## Production Deployment

### Using Docker Compose
```yaml
version: '3'
services:
  localai:
    image: localai/localai:v2
    ports:
      - "8000:8000"
    environment:
      - MODELS_PATH=/models
    volumes:
      - ./models:/models
    restart: unless-stopped
```

### Using systemd (Linux)
Create `/etc/systemd/system/localai.service`:
```ini
[Unit]
Description=LocalAI Service
After=network.target

[Service]
User=localai
WorkingDirectory=/home/localai
ExecStart=/home/localai/ollama serve
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Then start with:
```bash
sudo systemctl enable localai
sudo systemctl start localai
```

### Using PM2 (Node.js)
```bash
npm install -g pm2
pm2 start "ollama serve" --name localai
pm2 startup
pm2 save
```

## Resources

- **Ollama:** https://ollama.ai
- **LM Studio:** https://lmstudio.ai
- **LocalAI:** https://localai.io
- **Jan.ai:** https://jan.ai
- **Model Library:** https://huggingface.co/models

## Support

If you encounter issues:

1. Check logs: `ollama logs` or application logs
2. Verify network: `curl http://localhost:11434/api/tags`
3. Check Resource usage: `top` or Task Manager
4. Review documentation for your LocalAI variant
5. Test with curl before using in MetaAds

---

**Happy generating! 🚀**

For questions or issues, refer to the official documentation of your chosen LocalAI integration.
