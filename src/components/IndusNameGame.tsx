import { useEffect, useState } from 'react';
import BookButton from './BookButton';
import AmazonPurchaseButton from './AmazonPurchaseButton';
import { INDUS_SIGNS, type IndusSign } from '@/data/indusSigns';
import { MAX_NAME_LENGTH, hasUnsupportedCharacters, toSignWords } from '@/lib/indusName';
import { createNameImage } from '@/lib/indusNameImage';
import { SAMPLE_CHAPTERS_URL } from '@/config/book';
import { trackPurchaseClick } from '@/lib/purchase';

const SIGN_BY_LETTER = new Map(INDUS_SIGNS.map(sign => [sign.letter, sign]));
const EXAMPLE_NAME = 'Raghav';
const FILE_NAME = 'my-name-in-indus-signs.png';

const SignDrawing = ({ sign, className }: { sign: IndusSign; className: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true"><path d={sign.path} /></svg>
);

export default function IndusNameGame() {
  const [name, setName] = useState('');
  const [rightToLeft, setRightToLeft] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    try {
      setCanShare(Boolean(navigator.canShare?.({ files: [new File([''], FILE_NAME, { type: 'image/png' })] })));
    } catch { setCanShare(false); }
  }, []);

  const typedWords = toSignWords(name);
  const isExample = typedWords.length === 0;
  const words = isExample ? toSignWords(EXAMPLE_NAME) : typedWords;
  const unsupported = hasUnsupportedCharacters(name);

  const saveImage = async (share: boolean) => {
    setMessage('');
    try {
      const blob = await createNameImage(words, rightToLeft);
      if (share) {
        await navigator.share({ files: [new File([blob], FILE_NAME, { type: 'image/png' })] });
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = FILE_NAME;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      setMessage('Your picture has been downloaded.');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setMessage('The picture could not be made. Please try again, or take a screenshot.');
    }
  };

  return <>
    <section className="band-section" aria-labelledby="name-game-heading">
      <div className="site-container">
        <h2 id="name-game-heading" className="band-heading">Type your name</h2>
        {/* Masked so that session analytics never record what a visitor types. */}
        <div data-clarity-mask="true">
          <label htmlFor="indus-name" className="block mb-2 font-semibold">Your first name, in English letters</label>
          <input
            id="indus-name" type="text" value={name} maxLength={MAX_NAME_LENGTH}
            autoComplete="off" autoCapitalize="words" spellCheck={false} placeholder={EXAMPLE_NAME}
            aria-describedby="indus-name-help"
            onChange={event => { setName(event.target.value); setMessage(''); }}
            className="w-full max-w-xl min-h-[52px] px-4 border text-xl"
          />
          <p id="indus-name-help" className="mt-2 text-secondary">The name stays on your device. We don’t save it.</p>
          <p role="status" className="mt-1 text-accent">
            {unsupported && 'This game only has signs for the letters A to Z, so the other characters are left out.'}
          </p>

          <div className="content-panel mt-6 px-4 py-8 md:p-10">
            <p className="eyebrow text-center mb-6">{isExample ? `Example: ${EXAMPLE_NAME}` : 'Your name in signs'}</p>
            <div dir={rightToLeft ? 'rtl' : 'ltr'} className="flex flex-wrap justify-center gap-x-10 gap-y-6 md:gap-x-16">
              {words.map((word, wordIndex) => (
                <ul key={wordIndex} className="flex flex-wrap justify-center gap-x-2 gap-y-4 md:gap-x-4">
                  {[...word].map((letter, index) => {
                    const sign = SIGN_BY_LETTER.get(letter);
                    return sign && (
                      <li key={`${index}-${letter}`} className="text-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
                        <SignDrawing sign={sign} className="w-16 h-16 md:w-24 md:h-24 text-accent" />
                        <span className="font-serif text-lg text-heading">{letter}</span>
                        <span className="sr-only">: {sign.nickname}</span>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
            <p className="mt-8 text-center">
              <strong>Just for fun.</strong> This is a made-up code, not a translation. Nobody has deciphered the Indus script.
            </p>
          </div>
        </div>

        <label className="mt-5 flex items-center gap-3 min-h-11 cursor-pointer w-fit">
          <input type="checkbox" checked={rightToLeft} onChange={event => setRightToLeft(event.target.checked)} className="w-5 h-5 shrink-0 accent-primary" />
          <span>Write it right to left, the way most scholars think the script was read</span>
        </label>
        <div className="mt-4 flex flex-col sm:flex-row gap-4">
          <BookButton type="button" variant="outline" disabled={isExample} onClick={() => saveImage(false)}>Download as a picture</BookButton>
          {canShare && <BookButton type="button" variant="outline" disabled={isExample} onClick={() => saveImage(true)}>Share the picture</BookButton>}
        </div>
        <p role="status" className="mt-3 text-secondary">{message}</p>
      </div>
    </section>

    <section className="band-section border-t border-accent/35 final-glow" aria-labelledby="name-game-book">
      <div className="site-container">
        <h2 id="name-game-book" className="band-heading">What if someone could read it?</h2>
        <p className="text-lg max-w-3xl mb-6">In Raghav Kartikeya and the Tablets of Dharma, a nine-year-old from Mumbai can. That part is fiction too.</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <AmazonPurchaseButton placement="name-game" />
          <BookButton href="/shop#buy" variant="outline" onClick={() => trackPurchaseClick('OrderClick', 'name-game')}>Order a signed copy</BookButton>
        </div>
        <p className="mt-4"><a className="underline" href={SAMPLE_CHAPTERS_URL} target="_blank" rel="noopener noreferrer">Read the first two chapters free</a></p>
      </div>
    </section>

    <section className="band-section border-t border-accent/35" aria-labelledby="sign-key-heading">
      <div className="site-container">
        <h2 id="sign-key-heading" className="band-heading">The key to the code</h2>
        <p className="text-lg max-w-3xl mb-8">
          We picked 26 signs and gave each one an English letter. The nicknames only describe what each sign looks like to us today, and help you remember the code. Nobody knows what the signs meant.
        </p>
        <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3">
          {INDUS_SIGNS.map(sign => (
            <li key={sign.letter} className="content-panel p-3 text-center">
              <span className="block font-serif text-2xl text-heading">{sign.letter}</span>
              <SignDrawing sign={sign} className="w-14 h-14 md:w-16 md:h-16 mx-auto my-1 text-accent" />
              <span className="block text-sm text-secondary leading-snug">{sign.nickname}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="band-section border-t border-accent/35" aria-labelledby="name-game-disclaimer">
      <div className="site-container">
        <h2 id="name-game-disclaimer" className="band-heading">Please read: this is only a game</h2>
        <ul className="list-disc pl-5 space-y-3 text-lg max-w-3xl">
          <li><strong>The real script is undeciphered.</strong> Scholars have published more than a hundred attempts since the 1920s, and none is generally accepted.</li>
          <li><strong>The letters are our invention.</strong> No evidence links any of these signs to an English letter, sound or word. Your result is not a translation, and no one in the Indus Valley would have read it as your name.</li>
          <li><strong>It was probably not an alphabet.</strong> Scholars have counted more than 400 different signs, far more than an alphabet needs.</li>
          <li><strong>The drawings are modern.</strong> They are simplified pen versions of signs found on ancient objects, and may differ from the originals in detail.</li>
          <li><strong>Please don’t rely on it.</strong> It is a game for readers of a fantasy novel. Don’t use it for schoolwork, research or a tattoo you expect to mean something.</li>
        </ul>
        <p className="mt-6 text-sm text-secondary max-w-3xl">
          Sign drawings adapted from the Indus font by SANYALnet Labs, used under the <a className="underline" href="/licenses/indus-signs-OFL.txt">SIL Open Font License 1.1</a>. SANYALnet Labs has not endorsed this game. Script facts: <a className="underline" href="https://en.wikipedia.org/wiki/Indus_script" target="_blank" rel="noopener noreferrer">Indus script on Wikipedia</a>.
        </p>
      </div>
    </section>

  </>;
}
