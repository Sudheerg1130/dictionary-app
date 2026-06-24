import {
  FaVolumeUp,
  FaCopy,
  FaShare
} from "react-icons/fa";

import {
  FaHeart
} from "react-icons/fa6";

function WordCard({
  data,
  saveFav
}) {

  if (!data || !Array.isArray(data) || !data[0]) {
    return null;
  }

  const item = data[0];

  const playAudio = () => {
    const audio =
      item.phonetics?.find(
        p => p.audio
      );

    if (audio?.audio) {
      new Audio(audio.audio).play();
    }
  };

  const copyMeaning = () => {

    const text =
      item.meanings
        ?.map(
          m =>
            m.definitions
              ?.map(
                d => d.definition
              )
              .join("\n")
        )
        .join("\n\n");

    navigator.clipboard.writeText(
      text || item.word
    );

    alert("Copied");
  };

  const share = () => {

    navigator.clipboard.writeText(
      window.location.href
    );

    alert("Link Copied");
  };

  return (
    <div
      className="
      glass
      rounded-3xl
      p-8
      text-white
      mt-8
      "
    >

      <div
        className="
        flex
        justify-between
        items-center
        "
      >

        <div>

          <h1
            className="
            text-6xl
            font-bold
            "
          >
            {item.word}
          </h1>

          <p
            className="
            text-blue-300
            text-xl
            "
          >
            {
              item.phonetic ||
              "Pronunciation unavailable"
            }
          </p>

        </div>

        <div
          className="
          flex
          gap-4
          text-xl
          "
        >

          <button onClick={playAudio}>
            <FaVolumeUp />
          </button>

          <button onClick={copyMeaning}>
            <FaCopy />
          </button>

          <button onClick={share}>
            <FaShare />
          </button>

          <button
            onClick={() =>
              saveFav(item.word)
            }
          >
            <FaHeart />
          </button>

        </div>

      </div>

      {
        item.meanings?.map(
          (
            meaning,
            index
          ) => (

            <div
              key={index}
              className="
              mt-8
              bg-white/10
              p-5
              rounded-2xl
              "
            >

              <h2
                className="
                text-cyan-300
                text-2xl
                font-bold
                "
              >
                {
                  meaning.partOfSpeech
                }
              </h2>

              {
                meaning.definitions
                  ?.slice(0, 4)
                  .map(
                    (
                      d,
                      i
                    ) => (

                      <div
                        key={i}
                        className="mt-4"
                      >

                        <p>
                          📘 {d.definition}
                        </p>

                        <p>
                          💬 {
                            d.example ||
                            "No example"
                          }
                        </p>

                        <p>
                          ✨ {
                            d.synonyms?.join(", ")
                            ||
                            "None"
                          }
                        </p>

                        <p>
                          ⚡ {
                            d.antonyms?.join(", ")
                            ||
                            "None"
                          }
                        </p>

                      </div>

                    )
                  )
              }

            </div>

          )
        )
      }

    </div>
  );

}

export default WordCard;