export interface DailyFact {
  readonly number: string;
  readonly category: string;
  readonly text: string;
  readonly sourceUrl: string;
}

export const DAILY_FACTS: readonly DailyFact[] = [
  {
    number: '01',
    category: 'Tech History',
    text: 'Ada Lovelace published the first algorithm intended for a machine—computing Bernoulli numbers for Babbage’s Analytical Engine—in 1843.',
    sourceUrl: 'https://www.britannica.com/biography/Ada-Lovelace',
  },
  {
    number: '02',
    category: 'Computer Science',
    text: 'UTF-8 was sketched on a diner placemat by Ken Thompson and Rob Pike in 1992 to stay backward-compatible with ASCII.',
    sourceUrl: 'https://www.cl.cam.ac.uk/~mgk25/ucs/utf-8-history.txt',
  },
  {
    number: '03',
    category: 'Mathematics',
    text: 'In a group of just 23 people, the probability that at least two share a birthday exceeds 50%.',
    sourceUrl: 'https://mathworld.wolfram.com/BirthdayProblem.html',
  },
  {
    number: '04',
    category: 'Artificial Intelligence',
    text: 'The term "Artificial Intelligence" was coined in 1955 in the proposal for the Dartmouth Summer Research Project.',
    sourceUrl: 'https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth',
  },
  {
    number: '05',
    category: 'Space & Physics',
    text: 'Light takes about 8 minutes and 20 seconds to travel from the Sun’s surface to Earth.',
    sourceUrl: 'https://science.nasa.gov/sun/facts/',
  },
  {
    number: '06',
    category: 'Machine Learning',
    text: 'Random Forests reduce decision-tree overfitting by training each tree on a bootstrap sample and a random subset of features.',
    sourceUrl: 'https://link.springer.com/article/10.1023/A:1010933404324',
  },
  {
    number: '07',
    category: 'Data & Statistics',
    text: 'Anscombe’s Quartet shows four datasets with nearly identical mean, variance, and correlation that look completely different when plotted.',
    sourceUrl: 'https://www.jstor.org/stable/2682899',
  },
  {
    number: '08',
    category: 'Nature & Biology',
    text: 'Octopuses have three hearts—two pump blood to the gills, while the third circulates it to the rest of the body.',
    sourceUrl: 'https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us.html',
  },
  {
    number: '09',
    category: 'Engineering',
    text: 'HTTP status code 418 ("I’m a teapot") was defined in RFC 2324 in 1998 as an April Fools’ specification for Hyper Text Coffee Pot Control.',
    sourceUrl: 'https://datatracker.ietf.org/doc/html/rfc2324',
  },
  {
    number: '10',
    category: 'Computer Science',
    text: 'Python was named after the British comedy troupe "Monty Python’s Flying Circus," not the snake.',
    sourceUrl: 'https://docs.python.org/3/faq/general.html',
  },
  {
    number: '11',
    category: 'Space & Physics',
    text: 'Voyager 1, launched in 1977, is the farthest human-made object from Earth and still communicates via NASA’s Deep Space Network.',
    sourceUrl: 'https://science.nasa.gov/mission/voyager/voyager-1/',
  },
  {
    number: '12',
    category: 'Mathematics',
    text: 'Zero is the only real number that is neither positive nor negative, and its positional notation transformed arithmetic.',
    sourceUrl: 'https://www.britannica.com/science/zero-mathematics',
  },
  {
    number: '13',
    category: 'Tech History',
    text: 'Grace Hopper’s team documented an actual moth trapped in a Harvard Mark II relay in 1947, popularizing "debugging" in computing.',
    sourceUrl: 'https://www.history.navy.mil/our-collections/photography/numerical-and-alphabetical-series/nh-96000/nh-96566-kn.html',
  },
  {
    number: '14',
    category: 'Data & Statistics',
    text: 'Simpson’s Paradox occurs when a trend appears in several separate groups of data but reverses when the groups are combined.',
    sourceUrl: 'https://plato.stanford.edu/entries/paradox-simpson/',
  },
  {
    number: '15',
    category: 'Nature & Biology',
    text: 'Honeybees can communicate both the direction and distance of food sources using a figure-eight "waggle dance."',
    sourceUrl: 'https://www.britannica.com/science/waggle-dance',
  },
  {
    number: '16',
    category: 'Machine Learning',
    text: 'Extra Trees (Extremely Randomized Trees) select split thresholds at random rather than searching for the optimal cut at each node.',
    sourceUrl: 'https://link.springer.com/article/10.1007/s10994-006-6226-1',
  },
  {
    number: '17',
    category: 'Engineering',
    text: 'Git identifies every commit, tree, and file blob using a cryptographic hash of its contents and parent metadata.',
    sourceUrl: 'https://git-scm.com/book/en/v2/Git-Internals-Git-Objects',
  },
  {
    number: '18',
    category: 'Space & Physics',
    text: 'A single day on Venus (one full rotation) is longer than a Venusian year (one orbit around the Sun).',
    sourceUrl: 'https://science.nasa.gov/venus/venus-facts/',
  },
  {
    number: '19',
    category: 'Computer Science',
    text: 'Quicksort, invented by Tony Hoare in 1959 while working on machine translation, remains one of the fastest general-purpose sorting algorithms.',
    sourceUrl: 'https://amturing.acm.org/award_winners/hoare_4622167.cfm',
  },
  {
    number: '20',
    category: 'Mathematics',
    text: 'Euler’s identity e^(iπ) + 1 = 0 links five fundamental constants: 0, 1, e, i, and π.',
    sourceUrl: 'https://mathworld.wolfram.com/EulerFormula.html',
  },
  {
    number: '21',
    category: 'Artificial Intelligence',
    text: 'The perceptron, an early single-layer neural classifier, was introduced by Frank Rosenblatt in 1957.',
    sourceUrl: 'https://www.britannica.com/technology/perceptron',
  },
  {
    number: '22',
    category: 'Nature & Biology',
    text: 'Tardigrades can survive extreme dehydration by entering cryptobiosis, suspending measurable metabolic activity.',
    sourceUrl: 'https://www.britannica.com/animal/tardigrade',
  },
  {
    number: '23',
    category: 'Tech History',
    text: 'The first computer mouse prototype, built by Douglas Engelbart and Bill English in 1964, used a wooden shell and two perpendicular wheels.',
    sourceUrl: 'https://www.sri.com/hoi/computer-mouse-and-interactive-computing/',
  },
  {
    number: '24',
    category: 'Data & Statistics',
    text: 'Mean Absolute Error (MAE) weights all error magnitudes linearly, whereas RMSE penalizes large outliers quadratically.',
    sourceUrl: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
  },
  {
    number: '25',
    category: 'Space & Physics',
    text: 'GPS satellites must account for both special and general relativity; without clock corrections, positioning would drift by kilometres daily.',
    sourceUrl: 'https://www.nasa.gov/feature/goddard/2018/einstein-and-gps',
  },
  {
    number: '26',
    category: 'Computer Science',
    text: 'IndexedDB stores structured objects asynchronously inside the browser using transactional object stores and B-tree indexes.',
    sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API',
  },
  {
    number: '27',
    category: 'Engineering',
    text: 'The Apollo Guidance Computer flew to the Moon with roughly 72 kilobytes of read-only rope memory and 4 kilobytes of RAM.',
    sourceUrl: 'https://www.nasa.gov/history/alsj/a11/a11.agcmem.html',
  },
  {
    number: '28',
    category: 'Mathematics',
    text: 'There are infinitely many prime numbers, a result proven by Euclid in his Elements around 300 BCE.',
    sourceUrl: 'https://mathworld.wolfram.com/EuclidsTheorems.html',
  },
  {
    number: '29',
    category: 'Machine Learning',
    text: 'Fuzzy logic extends classical Boolean sets by allowing partial membership values between 0 and 1.',
    sourceUrl: 'https://plato.stanford.edu/entries/logic-fuzzy/',
  },
  {
    number: '30',
    category: 'Nature & Biology',
    text: 'Slime mold (Physarum polycephalum) can approximate shortest-path networks between food sources without a central brain.',
    sourceUrl: 'https://www.science.org/doi/10.1126/science.1177894',
  },
  {
    number: '31',
    category: 'Tech History',
    text: 'Tim Berners-Lee wrote the first web browser and web server in 1990 on a NeXTcube workstation at CERN.',
    sourceUrl: 'https://home.cern/science/computing/birth-web',
  },
];

export function getDailyFact(dayOfMonth: number): DailyFact {
  const safeIndex = Math.max(0, Math.min(DAILY_FACTS.length - 1, dayOfMonth - 1));
  const fact = DAILY_FACTS[safeIndex];
  if (fact) {
    return fact;
  }
  return {
    number: '01',
    category: 'Tech History',
    text: 'Ada Lovelace published the first algorithm intended for a machine—computing Bernoulli numbers for Babbage’s Analytical Engine—in 1843.',
    sourceUrl: 'https://www.britannica.com/biography/Ada-Lovelace',
  };
}
