/**
 * ============================================================
 *  PERSONALIZE YOUR SECRET LETTER HERE ♡
 * ============================================================
 *  Edit the fields below to add your own words and bouquet URL.
 *  You do not need to touch any layout or component files.
 */

// 4-digit secret passcode (never displayed on screen)
export const SECRET_PIN = '0404';

// External URL for the bouquet animation surprise.
export const BOUQUET_ANIMATION_URL = 'https://slovami.uz/4g7i5shq';

// Screen 01 — Password screen copy
export const PASSWORD_CONTENT = {
  heading: 'A little something for Affiiii',
  subtitle: 'But first, a tiny secret ♡',
  hint: 'PASSWORD HINT — MY DOB (DD/MM)',
  errorMessage: 'Hmm... try again, sweetheart ♡',
  unlockedMessage: 'Opening your letter ♡',
};

// Cute sorry images shown beside the locked password card (Screen 01 only)
export const LOCKED_SIDE_IMAGES = {
  left: {
    src: '/assets/sorry-cat-1.jpg',
    alt: 'Cute sad kitten standing up saying I am sorry, I did not mean to',
  },
  right: {
    src: '/assets/sorry-cat-2.jpg',
    alt: 'Cute illustrated cat holding a heart saying I am sorry, please forgive me',
  },
};

// Screen 02 — Secret letter copy
export const LETTER_CONTENT = {
  heading: 'To My Favourite Person ♡',
  dateLabel: 'A little note, kept just for you', // e.g., 'April 4, 2026' or leave empty '' to hide
  greeting: 'Dear Affiiiii,',
  paragraphs: [
    'Sabse Pahle i am so sorry for everything... i hope tum acche ho aur tumhari tabiyat bhi thik hai... Iss saal mujhse jo galtiya hui hai sab keliye maaf kardena... Thanks for being with me this year and giving me one of the best years of my life... ❤️',
    {
      lead: 'HAPPY NEW YEAR 2027, MY BUNNYYYY! 🐰❤️',
      text: ' I wish this year brings you endless happiness, good health, countless smiles and everything your heart desires. May all your dreams come true, and may this year be filled with beautiful memories and little moments that make you happy. I hope to be a part of those smiles too. ♡',
    },
    "Let's leave behind all the misunderstandings and start this year with a fresh heart and a fresh beginning. I wish we understand each other better and make more beautiful memories together. And one little request, please unblock me on Telegram and WhatsApp whenever you feel comfortable. I'd really love to talk to you again. ❤️",
  ],
  closing: 'With all my heart,',
  signature: 'Your Afridiiii ♡',
};

// Screen 03 — Bouquet surprise button copy
export const BOUQUET_CONTENT = {
  buttonText: 'One More Little Surprise For You ♡',
  supportingText: 'Because you deserve a little more happiness.',
};

// Stationery background asset path
export const STATIONERY_IMAGE_SRC = '/assets/floral-letter-background.jpg';
