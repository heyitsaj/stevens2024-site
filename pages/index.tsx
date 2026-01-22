import { useState, useEffect } from "react";
import ParticlesBackground from "@/components/ParticlesBackground";

export default function Stevens2024() {
  const [messages, setMessages] = useState<string[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch("/api/getMessages");
        const data = await res.json();
        setMessages(data.map((msg: { message: string }) => msg.message));
      } catch (error) {
        console.error("Error fetching messages:", error);
      } finally {
        setFetching(false);
      }
    };

    fetchMessages();
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <div className="title-banner max-w-screen relative z-10 w-full p-8" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
        <h1 className="title-text text-center font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-9xl">
          Congratulations to the class of 2024! We made it!
        </h1>
      </div>

      <div className="marquee-container relative z-0">
        {fetching ? (
          <div className="text-center text-2xl">Loading messages...</div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className="marquee-item"
              style={{
                left: `${(index % 6) * 16.66}vw`,
                animationDelay: `${index * 3}s`,
              }}
            >
              {msg}
            </div>
          ))
        )}
      </div>

      <ParticlesBackground />

      <style jsx>{`
        .title-banner {
          animation: fadeOutBanner 3s ease-in-out 5s forwards;
        }
        .title-text {
          animation: fadeOutText 3s ease-in-out 5s forwards;
        }
        .marquee-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }
        .marquee-item {
          padding: 0.5rem 1rem;
          font-size: 1.25rem;
          color: white;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 10px;
          position: absolute;
          top: 100vh;
          word-wrap: break-word;
          max-width: 15vw;
          animation: marquee 25s linear infinite;
        }
        @keyframes fadeOutBanner {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
            visibility: hidden;
          }
        }
        @keyframes fadeOutText {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
        @keyframes marquee {
          0% {
            top: 100vh;
            opacity: 0;
          }
          3% {
            opacity: 1;
          }
          97% {
            opacity: 1;
          }
          100% {
            top: -30vh;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
