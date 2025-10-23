import { useState, useEffect, useRef } from "react";

export default function AISuggest() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://localhost:9091/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input }),
      });

      const data = await res.json();
      if (data.error) {
        setResponse("⚠️ Error: " + data.error);
      } else {
        setResponse(data.reply);
      }
    } catch (err) {
      console.error("❌ API Error:", err);
      setResponse("Error: Unable to reach AI server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 60 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      radius: Math.random() * 2 + 1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${1 - dist / 120})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(59, 130, 246, 0.8)";
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Neon particle background */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full z-0"
      />

      <div className="relative flex flex-col items-center justify-start py-12 px-4 z-10">
        {/* White Card */}
        <div className="w-full max-w-3xl p-8 rounded-3xl bg-white shadow-xl border border-gray-200">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-6">
            Ask PricePilot
          </h1>

          {/* Textarea with floating label */}
          <div className="relative w-full mb-5">
            <textarea
              id="ai-input"
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder=" "
              className="peer w-full rounded-2xl border border-gray-400 bg-white text-gray-900 p-4 pt-6 text-lg placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all resize-none"
            />
            <label
              htmlFor="ai-input"
              className="absolute left-4 top-2 text-gray-500 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
            >
              Enter your product query
            </label>
          </div>

          {/* Search Button */}
<button
  onClick={handleAsk}
  disabled={loading}
  className={`w-full py-3 rounded-2xl font-semibold text-lg transition-all ${
    loading
      ? "bg-gray-400 cursor-not-allowed text-gray-200"
      : "bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 hover:scale-105 transform text-white shadow-lg"
  }`}
>
  {loading ? (
    <span className="flex items-center justify-center gap-2">
      Thinking
      <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
      <span className="w-2 h-2 bg-white rounded-full animate-pulse delay-200"></span>
      <span className="w-2 h-2 bg-white rounded-full animate-pulse delay-400"></span>
    </span>
  ) : (
    "Get Suggestion"
  )}
</button>

<style>{`
  .delay-200 { animation-delay: 0.2s; }
  .delay-400 { animation-delay: 0.4s; }
`}</style>


          {/* Response Box */}
          {response && (
            <div className="mt-6 p-6 rounded-2xl border border-gray-300 bg-gray-50 text-gray-900 whitespace-pre-wrap shadow-inner transition-all">
              {response}
            </div>
          )}
        </div>

        <p className="mt-6 text-gray-600 text-sm text-center max-w-md relative z-10">
          Powered by Perplexity AI
        </p>
      </div>
    </div>
  );
}
