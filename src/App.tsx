import { useState, useEffect } from "react";
import { api } from "./api/api";
import "./App.css";

export const App = () => {
  const [wisdom, setWisdom] = useState<string>("");
  const [spinning, setSpinning] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(200);
  const [showPrivateImage, setShowPrivateImage] = useState<boolean>(false);

  useEffect(() => {
    if (!spinning) return;

    const stopTime = 1500 + Math.random() * 2000;
    const startTime = Date.now();
    let timeoutId: number;

    const loop = async () => {
      try {
        const res = await api.get("");
        setWisdom(res.data.wisdom);
      } catch (error) {
        console.error(error);
      }

      if (Date.now() - startTime < stopTime) {
        timeoutId = setTimeout(loop, speed);
      } else {
        setSpinning(false);
        setSpeed(200);
      }
    };

    loop();

    return () => clearTimeout(timeoutId);
  }, [spinning, speed]);

  const handleClick = () => {
    if (!spinning) {
      setSpinning(true);
    } else {
      setSpeed((prev) => Math.max(80, prev - 40));
    }
  };



  return (
    <div>
      <div className="private-link">
        <span className="red-text">Private Link:</span>
        <br />
        <div className="link-clicker" onClick={() => setShowPrivateImage(true)}>
          <img src="/broken-image-icon.92d4496e.png" alt="broken" />
          <span className="blue-link">photo_20201208_235917.jpeg</span>
        </div>
      </div>

      {showPrivateImage && (
        <div
          className="secret-image-overlay"
          onClick={() => setShowPrivateImage(false)}
        >
          <img src="/pupa-private.jpg" alt="Secret Pupa" />
          <div className="close-btn">X</div>
        </div>
      )}

      <header className="header">
        <img
          src="/header-image.png"
          alt="Lessonalyzer"
          className="header-img"
        />
      </header>

      <div className="caution-tape"></div>

      <main className="main-layout">
        <aside className="col-left">
          <div className="korvo-ad-box">
            <img
              src="/korvo-ad-car-flash.png"
              className="ad-flash"
              alt="Buy Korvo's Car!"
            />
            <img
              src="/rainbow-arrow.gif"
              className="ad-arrow"
              alt="Arrow"
            />
            <img
              src="/car-sold-desktop.77eb8a85.png"
              className="ad-car"
              alt="Sold Car"
            />
          </div>
        </aside>

        <section className="col-center">
          <div className="purple-button" onClick={handleClick}>
            <img
              src="/button-desktop.6ff93e26.png"
              className="purple-bg"
              alt="Button"
            />

            <div className="purple-content">
              <span className="corner tl">
                click here
                <br />
                first
              </span>
              <span className="corner tr">
                click here
                <br />
                first
              </span>
              <span className="corner bl">
                click here
                <br />
                first
              </span>
              <span className="corner br">
                click here
                <br />
                first
              </span>

              <div className="center-text">
                {!wisdom && !spinning ? (
                  <>
                    <h1>Click Here</h1>
                    <h2>To learn your lesson</h2>
                  </>
                ) : wisdom ? (
                  <>
                    <h1 className="lesson-num">
                      Lesson #{wisdom.split(".")[0]}
                    </h1>
                    <h2 className="lesson-txt">
                      {wisdom.substring(wisdom.indexOf(".") + 1)}
                    </h2>
                  </>
                ) : null}
              </div>

              {!spinning && wisdom && (
                <div className="share-row">
                  <a
                    className="share-arrow left"
                    href="#"
                    onClick={(e) => e.preventDefault()}
                  >
                    <img
                      src="/share-with-friends.161d506d.png"
                      alt="share with ur human friends"
                    />
                  </a>

                  <div className="share-icons">
                    <a
                      className="share-circle"
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        window.location.href,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on Facebook"
                      title="Share on Facebook"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img
                        src="/fb-logo.png"
                        alt="Facebook"
                        className="share-logo"
                      />
                    </a>

                    <a
                      className="share-circle"
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                        window.location.href,
                      )}&text=${encodeURIComponent(wisdom)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on X"
                      title="Share on X"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img
                        src="/twitter-logo.png"
                        alt="Twitter"
                        className="share-logo"
                      />
                    </a>
                  </div>

                  <a
                    className="share-arrow right"
                    href="#"
                    onClick={(e) => e.preventDefault()}
                  >
                    <img
                      src="/share-with-friends.161d506d.png"
                      alt="share with ur human friends"
                      className="share-arrow-flip"
                    />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        <aside className="col-right">
          <div className="family-box">
            <img
              src="/fam-photo.png"
              className="fam-img"
              alt="Family"
            />
            <p className="fam-credit">
              * THIS SITE DESIGNED BY THE
              <br />
              SOLAR OPPOSITES
            </p>
          </div>
        </aside>
      </main>

      <div className="banner-420-wrapper">
        <img src="/emoji.png" className="siren-icon" alt="Siren" />
        <img
          src="/bad-gateway.png"
          className="bad-gateway-img"
          alt="420 Bad Gateway"
        />
        <img
          src="/pupa-coin.gif"
          className="pupa-coin-img"
          alt="Pupa Coin"
        />
      </div>

      <div className="fire-container"></div>

      <footer className="site-footer">
        <a
          href="https://www.youtube.com/watch?v=Q8XKDVYBcQc"

        >
          Terms of Service
        </a>
        <a
          href="https://www.youtube.com/watch?v=Q8XKDVYBcQc"

        >
          Privacy Policy
        </a>
        <a
          href="https://www.youtube.com/watch?v=Q8XKDVYBcQc"

        >
          Your California Privacy Rights
        </a>
        <a
          href="https://www.youtube.com/watch?v=Q8XKDVYBcQc"

        >
          About Ads
        </a>
      </footer>
    </div>
  );
};

export default App;
