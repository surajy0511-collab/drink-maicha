import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const assetUrl = (filename) => `${import.meta.env.BASE_URL}assets/${filename}`
const siteUrls = {
  home: import.meta.env.BASE_URL,
  about: `${import.meta.env.BASE_URL}about-us/`,
  experiences: `${import.meta.env.BASE_URL}experiences-promotions/`,
  game: `${import.meta.env.BASE_URL}whisk-up-your-own/`,
  gallery: `${import.meta.env.BASE_URL}gallery/`,
  recommendation: `${import.meta.env.BASE_URL}find-your-matcha/`,
}

const drinkImages = {
  matcha: 'page-03-02',
  tea: 'page-03-03',
  coffee: 'page-03-04',
  gallery647: 'gallery-647',
  gallery792: 'gallery-792',
  gallery7d4: 'gallery-7d4',
  gallery8cd: 'gallery-8cd',
  gallery9b77: 'gallery-9b77',
  galleryCozy: 'gallery-cozy',
  galleryD6: 'gallery-d6',
  galleryD8: 'gallery-d8',
  galleryImg6714: 'gallery-img6714',
  galleryImg7394: 'gallery-img7394',
  galleryImg7439: 'gallery-img7439',
  galleryJoked: 'gallery-joked',
  logo: assetUrl('drink-maicha-logo.svg'),
  heroMascot: assetUrl('hero-mascot.png'),
  aboutChapter1: 'about-chapter-01',
  aboutChapter2: 'about-chapter-02',
  mascot: 'mascot',
  cafeWindow: 'page-02-01',
  interior1: 'page-04-01',
  interior2: 'page-06-01',
  interior3: 'page-06-02',
  interior4: 'page-06-03',
  interior5: 'page-06-04',
  interior6: 'page-06-05',
  interior7: 'page-06-06',
  interior8: 'page-06-07',
  origin: 'page-05-06',
  handMatcha: 'page-05-05',
  teaField: 'tea-field',
  workshop1: 'page-07-05',
  workshop2: 'page-07-02',
  workshop3: 'page-07-04',
  workshopEvent: 'page-07-03',
  collab: 'page-07-02',
  workshopDiscovery: 'workshop-discovery',
  workshopLab: 'workshop-lab',
  workshopMasterclass: 'workshop-masterclass',
  collabJasmineLimeade: 'collab-jasmine-limeade',
  replacementMatcha: 'replacement-matcha-your-way',
  replacementLiveMatcha: 'replacement-live-matcha',
  replacementIdea: 'replacement-your-idea',
  replacementCustomer: 'replacement-customer-first',
  replacementWhisked: 'replacement-whisked',
}

const imageDimensions = {
  'gallery-647': [1086, 1448],
  'gallery-792': [1086, 1448],
  'gallery-7d4': [950, 1655],
  'gallery-8cd': [1086, 1448],
  'gallery-9b77': [1448, 1086],
  'gallery-cozy': [1086, 1448],
  'gallery-d6': [1122, 1402],
  'gallery-d8': [1086, 1448],
  'gallery-img6714': [4284, 5712],
  'gallery-img7394': [4284, 5712],
  'gallery-img7439': [4284, 5712],
  'gallery-joked': [1086, 1448],
  'page-02-01': [1286, 1714],
  'page-03-02': [849, 909],
  'page-03-03': [589, 668],
  'page-03-04': [849, 909],
  'page-04-01': [1286, 1714],
  'page-05-05': [857, 1143],
  'page-05-06': [857, 1143],
  'page-06-01': [652, 869],
  'page-06-02': [652, 869],
  'page-06-03': [543, 724],
  'page-06-04': [759, 746],
  'page-06-05': [1286, 1714],
  'page-06-06': [543, 724],
  'page-06-07': [652, 869],
  'page-07-02': [472, 602],
  'page-07-03': [472, 556],
  'page-07-04': [543, 724],
  'page-07-05': [1286, 1714],
  'tea-field': [1280, 1707],
  mascot: [768, 768],
  'about-chapter-01': [768, 1024],
  'about-chapter-02': [768, 1024],
  'workshop-discovery': [768, 1024],
  'workshop-lab': [851, 768],
  'workshop-masterclass': [768, 768],
  'collab-jasmine-limeade': [768, 1024],
  'replacement-customer-first': [1080, 1350],
  'replacement-live-matcha': [973, 1616],
  'replacement-matcha-your-way': [686, 857],
  'replacement-whisked': [1111, 1416],
  'replacement-your-idea': [1080, 1080],
}
const imageWidths = [320, 480, 640, 800, 960, 1280]

function ResponsiveImage({ image, alt, sizes = '100vw', loading = 'lazy', fetchPriority, ...props }) {
  const [width, height] = imageDimensions[image]
  const maxSourceWidth = Math.min(width, 1280)
  const widths = [...imageWidths.filter((candidate) => candidate < maxSourceWidth), maxSourceWidth]
  const fallbackWidth = widths[widths.length - 1]
  const srcSet = widths
    .map((candidate) => `${assetUrl(`${image}-${candidate}.webp`)} ${candidate}w`)
    .join(', ')

  return (
    <img
      src={assetUrl(`${image}-${fallbackWidth}.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      {...props}
    />
  )
}

const matchaBlends = [
  { value: 'signature', label: 'Signature Matcha', note: 'jasmine milk tea + lychee', description: 'jasmine milk tea, lychee + matcha. not to pick favourites, but…', color: '#81964d', accent: '#c4d083' },
  { value: 'latte', label: 'Matcha Latte', note: 'fresh matcha + milk', description: 'fresh matcha + milk. no plot twists. just really good matcha', color: '#91aa65', accent: '#e4dfb8' },
  { value: 'guiltea', label: 'Guiltea Pleasure', note: 'vanilla bean + white chocolate milk', description: 'vanilla bean, white chocolate milk + matcha. zero regrets, obviously', color: '#a49554', accent: '#ead69a' },
  { value: 'nine-to-five', label: '9-to-5', note: 'earl grey + matcha', description: 'earl grey, milk + matcha. full-bodied, fragrant and doing the most', color: '#657c43', accent: '#bdc582' },
  { value: 'date-night', label: 'Date Night', note: 'jasmine milk tea + matcha', description: 'jasmine milk tea + matcha. smooth, fragrant and easy to fall for', color: '#91a85b', accent: '#d8d89a' },
  { value: 'strawberry', label: 'Strawberry Matcha', note: 'strawberry milk + matcha', description: 'strawberry, milk + matcha. looks sweet. has layers', color: '#a27d67', accent: '#e4b7a5' },
  { value: 'dnd', label: 'DND', note: 'matcha + water over ice', description: 'matcha + water over ice. no milk. no nonsense. dnd', color: '#527338', accent: '#98b269' },
  { value: 'coast-is-clear', label: 'Coast Is Clear', note: 'matcha + coconut water', description: 'matcha + coconut water. hydrated, caffeinated, and currently unavailable', color: '#67917b', accent: '#bfd8bb' },
]
const teaBlends = [
  { value: 'oolong-brew', label: 'Oolong Brew', note: 'aromatic, toasty + roasted', description: 'aromatic, toasty, roasted. pro tip: add salted praline cloud foam' },
  { value: 'jasmine-brew', label: 'Jasmine Brew', note: 'light + floral', description: 'delicate jasmine tea — light, floral finish. pro tip: add cheese cloud foam for zero regrets' },
  { value: 'earl-grey-brew', label: 'Earl Grey Brew', note: 'fragrant, bright + flavourful', description: 'fragrant earl grey, bright + flavourful. pro tip: finish off with a cloud foam' },
  { value: 'jasmine-limeade', label: 'Jasmine Limeade', note: 'tart, floral + refreshing', description: 'jasmine tea + fresh lime. tart, floral + dangerously refreshing' },
  { value: 'mixed-signals', label: 'Mixed Signals', note: 'chai, earl grey + creamy milk', description: 'chai meets earl grey + creamy milk. hot, confusing, delicious' },
]
const coffeeBlends = [
  { value: 'coffee', label: 'Coffee', note: 'balanced + carefully brewed', description: 'coffee made with care. balanced, rich and just right for the moment' },
]
const coffeeRecommendationQuestions = [
  {
    title: 'How do you take your coffee?',
    answers: [
      { label: 'Simple & classic', note: 'clean and balanced', scores: { coffee: 3 } },
      { label: 'Milk & mellow', note: 'soft and creamy', scores: { coffee: 2 } },
      { label: 'Strong & direct', note: 'bold and full-bodied', scores: { coffee: 3 } },
    ],
  },
]
const drinkTypeQuestion = {
  title: 'What are you in the mood for?',
  answers: [
    { value: 'matcha', label: 'Matcha', note: 'whisked, creamy or flavour-forward' },
    { value: 'tea', label: 'Straight tea', note: 'brewed, bright or beautifully aromatic' },
    { value: 'coffee', label: 'Coffee', note: 'balanced, rich or beautifully made' },
  ],
}
const matchaRecommendationQuestions = [
  {
    title: 'What kind of flavour feels like you?',
    answers: [
      { label: 'Creamy & classic', note: 'fresh matcha and milk', scores: { latte: 2, guiltea: 1 } },
      { label: 'Floral & playful', note: 'jasmine, with a fruity twist', scores: { signature: 2, 'date-night': 2 } },
      { label: 'Sweet little treat', note: 'a dessert-like matcha', scores: { guiltea: 2, strawberry: 1 } },
      { label: 'Bright & tea-forward', note: 'a clear, brewed tea note', scores: { 'nine-to-five': 2, dnd: 1, 'coast-is-clear': 1 } },
    ],
  },
  {
    title: 'What is your afternoon energy?',
    answers: [
      { label: 'Slow & steady', note: 'a gentle, familiar pause', scores: { latte: 1, 'date-night': 1 } },
      { label: 'Curious & playful', note: 'something a little unexpected', scores: { signature: 1, 'nine-to-five': 1, guiltea: 1 } },
      { label: 'Fresh & focused', note: 'clean and uncomplicated', scores: { dnd: 1, 'coast-is-clear': 1, 'nine-to-five': 1 } },
      { label: 'Sweet tooth first', note: 'a little treat-yourself moment', scores: { guiltea: 1, strawberry: 1 } },
    ],
  },
  {
    title: 'Which base would you reach for?',
    answers: [
      { label: 'Milk / latte-style', note: 'soft, creamy and familiar', scores: { latte: 1, signature: 1, 'date-night': 1, guiltea: 1, strawberry: 1 } },
      { label: 'Jasmine milk tea', note: 'floral and fragrant', scores: { signature: 2, 'date-night': 2 } },
      { label: 'Strawberry milk', note: 'fruity and playful', scores: { strawberry: 3 } },
      { label: 'Water over ice', note: 'just matcha and water', scores: { dnd: 3 } },
      { label: 'Coconut water', note: 'a crisp, refreshing base', scores: { 'coast-is-clear': 3 } },
      { label: 'Vanilla + white chocolate milk', note: 'a rich, sweet pairing', scores: { guiltea: 3 } },
    ],
  },
]

const teaRecommendationQuestions = [
  {
    title: 'What kind of flavour sounds right?',
    answers: [
      { label: 'Light & floral', note: 'delicate, with a fragrant finish', scores: { 'jasmine-brew': 2, 'jasmine-limeade': 1 } },
      { label: 'Tart & refreshing', note: 'a bright citrus lift', scores: { 'jasmine-limeade': 3 } },
      { label: 'Fragrant & bright', note: 'a little depth, without the heaviness', scores: { 'earl-grey-brew': 3, 'jasmine-brew': 1 } },
      { label: 'Toasty & roasted', note: 'aromatic, with a deeper finish', scores: { 'oolong-brew': 3 } },
      { label: 'Creamy & spiced', note: 'chai meets earl grey', scores: { 'mixed-signals': 3 } },
    ],
  },
  {
    title: 'How do you want your cup to feel?',
    answers: [
      { label: 'Easy & delicate', note: 'light, floral and uncomplicated', scores: { 'jasmine-brew': 2, 'jasmine-limeade': 1 } },
      { label: 'Bright & lively', note: 'fresh citrus and floral notes', scores: { 'jasmine-limeade': 2, 'earl-grey-brew': 1 } },
      { label: 'Full of character', note: 'fragrant, aromatic and layered', scores: { 'earl-grey-brew': 2, 'oolong-brew': 1 } },
      { label: 'Warm & comforting', note: 'creamy, spiced and a little unexpected', scores: { 'mixed-signals': 2 } },
      { label: 'Slow & toasty', note: 'a roasted tea to linger over', scores: { 'oolong-brew': 2, 'jasmine-brew': 1 } },
    ],
  },
  {
    title: 'Anything extra?',
    answers: [
      { label: 'Keep it simple', note: 'let the tea do its thing', scores: { 'oolong-brew': 1, 'jasmine-brew': 1, 'earl-grey-brew': 1 } },
      { label: 'A little cloud foam', note: 'something soft on top', scores: { 'oolong-brew': 2, 'jasmine-brew': 1, 'earl-grey-brew': 2 } },
      { label: 'A fresh citrus lift', note: 'tart, floral and refreshing', scores: { 'jasmine-limeade': 3 } },
      { label: 'Creamy chai notes', note: 'bold, warm and layered', scores: { 'mixed-signals': 3 } },
    ],
  },
]

function getDrinkRecommendation(answers, drinks) {
  const scores = Object.fromEntries(drinks.map(({ value }) => [value, 0]))

  answers.forEach((answer) => {
    Object.entries(answer.scores).forEach(([drink, score]) => {
      scores[drink] += score
    })
  })

  return drinks.reduce((best, drink) =>
    scores[drink.value] > scores[best.value] ? drink : best
  )
}
const matchaTemperatures = [
  { value: 'hot', label: 'Hot' },
  { value: 'cold', label: 'Cold' },
]
const matchaSizes = [
  { value: 'small', label: 'Small' },
  { value: 'regular', label: 'Regular' },
]
const matchaSweetness = [
  { value: '0%', label: 'Zero', texture: 'none' },
  { value: '25%', label: 'Low · 25%', texture: 'light' },
  { value: '50%', label: 'Medium · 50%', texture: 'medium' },
  { value: '75%', label: 'High · 75%', texture: 'rich' },
]
const matchaAddOns = [
  { value: 'salted-praline', label: 'Salted praline cloud foam', kind: 'foam', color: '#b78c61' },
  { value: 'cheese-foam', label: 'Cheese foam', kind: 'foam', color: '#ead8a6' },
  { value: 'vanilla-honey', label: 'Vanilla honey foam', kind: 'foam', color: '#e6c77e' },
  { value: 'oat-milk', label: 'Oat milk', kind: 'milk', color: '#d9c99e' },
  { value: 'extra-matcha', label: 'Extra matcha shot', kind: 'shot', color: '#4d7136' },
  { value: 'agave', label: 'Agave sweetener', kind: 'sweetener', color: '#d3a643' },
]

function Navigation({ page }) {
  const [open, setOpen] = useState(false)
  const [atHero, setAtHero] = useState(true)

  useEffect(() => {
    const update = () => setAtHero(page === 'home' && window.scrollY < window.innerHeight * 0.72)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [page])

  const links = [
    { page: 'home', label: 'Home', href: siteUrls.home },
    { page: 'about', label: 'About Us', href: siteUrls.about },
    { page: 'gallery', label: 'Gallery', href: siteUrls.gallery },
    { page: 'game', label: 'Try Whisking Your Matcha Here!', href: siteUrls.game },
    { page: 'recommendation', label: 'Find Your Pour', href: siteUrls.recommendation },
    { page: 'experiences', label: 'Workshops & Experiences', href: siteUrls.experiences },
  ]

  return (
    <>
      <nav className="nav" aria-label="Primary navigation">
        <a className={`nav-logo ${page === 'home' && atHero ? 'nav-logo-hidden' : ''}`} href={siteUrls.home} aria-label="drink maicha, go to home">
          <img src={drinkImages.logo} alt="" />
        </a>
        <button className={`menu-button ${open ? 'is-open' : ''}`} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-menu" aria-label="Toggle menu">
          <span /><span />
        </button>
      </nav>
      <div className={`menu-panel ${open ? 'is-open' : ''}`} id="primary-menu" aria-hidden={!open} inert={!open}>
        <div className="menu-links">
          {links.map(({ page: targetPage, label, href }, index) =>
            <a href={href} key={targetPage} aria-current={page === targetPage ? 'page' : undefined} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{label}
            </a>
          )}
        </div>
      </div>
    </>
  )
}

function BrushMark({ className = '' }) {
  return <span className={`brush-mark ${className}`} aria-hidden="true" />
}

function MatchaMixer() {
  const [recipe, setRecipe] = useState(() => {
    const requestedBlend = new URLSearchParams(window.location.search).get('blend')
    return {
    blend: matchaBlends.some(({ value }) => value === requestedBlend) ? requestedBlend : 'signature',
    temperature: 'cold',
    size: 'regular',
    sweetness: '50%',
    addOns: [],
    }
  })
  const [step, setStep] = useState(0)
  const totalSteps = 7
  const blend = matchaBlends.find(({ value }) => value === recipe.blend)
  const selectedAddOns = matchaAddOns.filter(({ value }) => recipe.addOns.includes(value))
  const foam = selectedAddOns.find(({ kind }) => kind === 'foam')
  const hasPoured = step >= 4
  const ready = step === totalSteps
  const addOnDescription = selectedAddOns.map(({ label }) => label).join(', ')
  const drinkDescription = `${recipe.size} / ${recipe.temperature} / ${recipe.sweetness} sweetness${addOnDescription ? ` / ${addOnDescription}` : ''}.`
  const sweetness = matchaSweetness.find(({ value }) => value === recipe.sweetness)
  const sweetnessOpacity = { none: 0.08, light: 0.18, medium: 0.32, rich: 0.52 }[sweetness.texture]
  const cupClasses = [
    'mix-stage',
    `blend-${blend.value}`,
    `temperature-${recipe.temperature}`,
    `size-${recipe.size}`,
    recipe.addOns.includes('extra-matcha') && 'has-extra-matcha',
    recipe.addOns.includes('agave') && 'has-agave',
    recipe.addOns.includes('oat-milk') && 'has-oat-milk',
    foam && `foam-${foam.value}`,
    `step-${step}`,
    step === 2 && 'is-whisking',
    step >= 2 && step < 4 && 'is-whisked',
    step >= 3 && 'has-serving-cup',
    step === 4 && 'is-pouring',
    step === 6 && 'is-stirring',
    ready && 'is-ready',
  ].filter(Boolean).join(' ')
  const chasenTines = Array.from({ length: 31 }, (_, index) => {
    const position = index / 30
    const rootX = 46 + position * 28
    const flareX = 18 + position * 84
    const tipX = 28 + position * 64
    const tipY = 286 - Math.sin(Math.PI * position) * 12
    const curlX = (0.5 - position) * 10
    const controlX = rootX + (flareX - rootX) * 0.55
    return `M${rootX.toFixed(1)} 100 C${controlX.toFixed(1)} 132 ${flareX.toFixed(1)} 164 ${flareX.toFixed(1)} 204 C${flareX.toFixed(1)} 232 ${(tipX + curlX).toFixed(1)} ${(tipY - 16).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`
  })

  const chooseOption = (key, value) => {
    setRecipe((current) => ({ ...current, [key]: value }))
    setStep(0)
  }

  const toggleAddOn = (value) => {
    const option = matchaAddOns.find((addOn) => addOn.value === value)
    setRecipe((current) => ({
      ...current,
      addOns: current.addOns.includes(value)
        ? current.addOns.filter((addOn) => addOn !== value)
        : [
            ...current.addOns.filter((addOn) =>
              option?.kind === 'foam'
                ? matchaAddOns.find((item) => item.value === addOn)?.kind !== 'foam'
                : true
            ),
            value,
          ],
    }))
    setStep(0)
  }

  const advanceStep = () => {
    setStep((current) => current >= totalSteps ? 0 : current + 1)
  }
  const actionLabels = [
    'ADD WATER',
    'WHISK MATCHA',
    'PREPARE CUP',
    'POUR MATCHA',
    'ADD SWEETNESS',
    'STIR IT IN',
    foam ? 'ADD CLOUD FOAM' : 'FINISH CUP',
    'MAKE ANOTHER',
  ]
  const stepCopy = [
    'your matcha is sifted into the bowl. add 80°C water to begin',
    'water is in the bowl. whisk briskly in an m-shaped motion',
    `fine foam is ready. a real bowl takes about 15 seconds to whisk; set your ${recipe.size} ${recipe.temperature} cup`,
    `your ${recipe.size} ${recipe.temperature} cup is ready. pour in the matcha`,
    'the matcha is in the cup. add your selected sweetness and extras',
    'your sweetness and extras are in. give the drink a quick stir',
    foam ? `finish with your selected ${foam.label}` : 'the drink is stirred. finish your cup',
  ]
  const renderAddOnOption = (option) => (
    <button
      className={`mix-option ${recipe.addOns.includes(option.value) ? 'is-selected' : ''}`}
      type="button"
      aria-pressed={recipe.addOns.includes(option.value)}
      key={option.value}
      onClick={() => toggleAddOn(option.value)}
    >
      {option.label}
    </button>
  )

  return (
    <section className="matcha-game" id="mix" aria-labelledby="matcha-game-title">
      <div className="matcha-game-copy">
        <p className="mix-kicker">A LITTLE PLAY BEFORE YOUR POUR</p>
        <h2 className="matcha-game-title" id="matcha-game-title">TRY WHISKING<br /><em>your matcha here!</em></h2>
        <p className="mix-intro">sift, add 80°C water, whisk it smooth, then pour into a cup made to your size and taste</p>

        <div className="mix-controls">
          <fieldset className="mix-choice mix-choice-blend">
            <legend><span>01</span> PICK YOUR MATCHA</legend>
            <div className="mix-blend-options">
              {matchaBlends.map((option) => (
                <button
                  className={`mix-blend-option ${recipe.blend === option.value ? 'is-selected' : ''}`}
                  type="button"
                  aria-pressed={recipe.blend === option.value}
                  key={option.value}
                  onClick={() => chooseOption('blend', option.value)}
                >
                  <span>{option.label}</span>
                  <small>{option.note}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mix-choice mix-choice-serve">
            <legend><span>02</span> HOT / COLD + SIZE</legend>
            <div className="mix-serve-options">
              <div className="mix-subchoice">
                <span className="mix-subchoice-label">TEMPERATURE</span>
                <div className="mix-choice-options">
                  {matchaTemperatures.map((option) => (
                    <button className={`mix-option ${recipe.temperature === option.value ? 'is-selected' : ''}`} type="button" aria-pressed={recipe.temperature === option.value} key={option.value} onClick={() => chooseOption('temperature', option.value)}>
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mix-subchoice">
                <span className="mix-subchoice-label">SIZE</span>
                <div className="mix-choice-options">
                  {matchaSizes.map((option) => (
                    <button className={`mix-option ${recipe.size === option.value ? 'is-selected' : ''}`} type="button" aria-pressed={recipe.size === option.value} key={option.value} onClick={() => chooseOption('size', option.value)}>
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset className="mix-choice mix-choice-sweetness">
            <legend><span>03</span> SWEETENER LEVEL</legend>
            <div className="mix-choice-options">
              {matchaSweetness.map((option) => (
                <button className={`mix-option ${recipe.sweetness === option.value ? 'is-selected' : ''}`} type="button" aria-pressed={recipe.sweetness === option.value} key={option.value} onClick={() => chooseOption('sweetness', option.value)}>
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mix-choice mix-choice-addons">
            <legend><span>04</span> CLOUD FOAMS</legend>
            <div className="mix-choice-options">
              {matchaAddOns.filter(({ kind }) => kind === 'foam').map(renderAddOnOption)}
            </div>
          </fieldset>

          <fieldset className="mix-choice mix-choice-addons">
            <legend><span>05</span> ADD ONS</legend>
            <div className="mix-choice-options">
              {matchaAddOns.filter(({ kind }) => kind !== 'foam').map(renderAddOnOption)}
            </div>
            <p className="mix-addon-hint">pick as many as you like, or keep it simple</p>
          </fieldset>
        </div>
      </div>

      <div className="mix-play">
        <div className="mix-play-heading">
          <span>THE MATCHA RITUAL</span>
          <span>{String(step).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}</span>
        </div>
        <div
          className={cupClasses}
          style={{
            '--matcha-color': blend.color,
            '--blend-accent': blend.accent,
            '--milk-color': recipe.addOns.includes('oat-milk') ? '#d9c99e' : '#f0e2c5',
            '--sweetener-color': recipe.sweetness === '0%' ? blend.accent : recipe.sweetness === '75%' ? '#d4bb68' : '#b9b66f',
            '--sweetness-opacity': sweetnessOpacity,
            '--foam-color': foam?.color || 'transparent',
            '--bowl-level': step === 0 ? '0%' : step === 1 ? '38%' : step < 4 ? '46%' : '0%',
            '--liquid-level': hasPoured ? '76%' : '0%',
          }}
        >
          <div className="mix-prep">
            <div
              className="mix-bowl"
              role="img"
              aria-label={hasPoured ? 'Empty chawan after pouring' : `Chawan with ${blend.label}`}
            >
              <span className="mix-bowl-powder" />
              <span className="mix-bowl-liquid">
                <span className="mix-liquid-pattern" />
              </span>
              {step >= 2 && step < 4 && <span className="mix-bowl-foam" />}
              <span className="mix-bowl-foot" />
            </div>
            <svg className="mix-whisk" viewBox="0 0 120 300" aria-hidden="true">
              <defs>
                <linearGradient id="chasen-bamboo" x1="0" x2="1">
                  <stop offset="0" stopColor="#956d3f" />
                  <stop offset=".22" stopColor="#e0c58f" />
                  <stop offset=".52" stopColor="#f3dfae" />
                  <stop offset=".82" stopColor="#c39b60" />
                  <stop offset="1" stopColor="#8d6538" />
                </linearGradient>
              </defs>
              <path className="chasen-handle" d="M43 10Q60 3 77 10L73 88Q60 96 47 88Z" />
              <path className="chasen-grain" d="M49 19L50 78M55 15L56 84M65 15L64 84M71 19L70 78M44 29Q60 33 76 29" />
              <path className="chasen-binding-band" d="M47 84Q60 89 73 84L72 101Q60 106 48 101Z" />
              <path className="chasen-binding" d="M48 89Q60 94 72 89M48 94Q60 99 72 94M49 99Q60 104 71 99M49 87L57 102M56 89L64 103M63 89L70 101" />
              <g className="chasen-tines">
                {chasenTines.map((d, index) => <path key={index} d={d} />)}
              </g>
            </svg>
          </div>
          <div className={`mix-serving-cup size-${recipe.size}`} role="img" aria-hidden={step < 3} aria-label={`${blend.label}, ${recipe.size} ${recipe.temperature} cup, ${sweetness.label} sweetness${addOnDescription ? `, ${addOnDescription}` : ''}`}>
            <span className="mix-serving-liquid mix-liquid">
              {step >= 5 && <span className="mix-liquid-pattern" />}
              {foam && ready && <span className="mix-foam" />}
              {recipe.temperature === 'cold' && <span className="mix-ice mix-ice-one" />}
              {recipe.temperature === 'cold' && <span className="mix-ice mix-ice-two" />}
              {recipe.temperature === 'cold' && <span className="mix-ice mix-ice-three" />}
            </span>
            <span className="mix-cup-shine" />
          </div>
          {recipe.temperature === 'hot' && hasPoured && <span className="mix-steam" aria-hidden="true"><i /><i /><i /></span>}
        </div>
        <div
          className="mix-progress"
          role="progressbar"
          aria-label="Matcha preparation progress"
          aria-valuemin={0}
          aria-valuemax={totalSteps}
          aria-valuenow={step}
        >
          <span style={{ width: `${(step / totalSteps) * 100}%` }} />
        </div>
        <p className="mix-whisk-hint" aria-hidden="true">
          <span>{ready ? 'YOUR CUP IS READY' : 'CLICK HERE'}</span>
          {!ready && <svg viewBox="0 0 16 22"><path d="M8 1v18m0 0-6-6m6 6 6-6" /></svg>}
        </p>
        <button
          className="mix-whisk-button"
          type="button"
          onClick={advanceStep}
          aria-label={ready ? 'Make another matcha' : `${actionLabels[step]}, step ${step + 1} of ${totalSteps}`}
        >
          <span>{actionLabels[step]}</span>
          <b aria-hidden="true">{ready ? '↻' : `${step}/0${totalSteps}`}</b>
        </button>
        <p className="mix-status" aria-live="polite">
          {ready ? <><strong>{blend.label}.</strong> {drinkDescription}</> : stepCopy[step]}
        </p>
      </div>
    </section>
  )
}

function MatchaRecommendationPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)
  const questions = [
    drinkTypeQuestion,
    ...(answers[0]?.value === 'tea'
      ? teaRecommendationQuestions
      : answers[0]?.value === 'coffee'
        ? coffeeRecommendationQuestions
        : matchaRecommendationQuestions),
  ]
  const question = questions[step]

  const chooseAnswer = (answer) => {
    setAnswers((current) => {
      const next = current.slice(0, step)
      next[step] = answer
      return next
    })
    setResult(null)
  }

  const continueQuiz = () => {
    if (!answers[step]) return
    if (step < questions.length - 1) {
      setStep((current) => current + 1)
      return
    }
    const category = answers[0].value
    const drinks = category === 'tea'
      ? teaBlends
      : category === 'coffee'
        ? coffeeBlends
        : matchaBlends
    setResult({ ...getDrinkRecommendation(answers.slice(1), drinks), category })
  }

  const startAgain = () => {
    setStep(0)
    setAnswers([])
    setResult(null)
  }

  return (
    <>
      <header className="recommendation-intro">
        <p className="kicker">FOUR QUESTIONS / ONE VERY GOOD CUP</p>
        <h1>FIND YOUR<br /><em>POUR</em></h1>
        <p>a little about your mood, a little about your flavour moodboard — then a matcha or straight tea from our menu that feels like you</p>
      </header>
      <section className="matcha-quiz" aria-label="Drink recommendation quiz">
        <div className="quiz-card">
          {!result ? (
            <>
              <div className="quiz-progress">
                <span>QUESTION {String(step + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}</span>
                <div role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={step + 1}>
                  <span style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
                </div>
              </div>
              <p className="quiz-kicker">A QUICK LITTLE CHECK-IN</p>
              <h2>{question.title}</h2>
              <div className="quiz-options" role="group" aria-label={question.title}>
                {question.answers.map((answer, index) => (
                  <button
                    className={`quiz-option ${answers[step] === answer ? 'is-selected' : ''}`}
                    type="button"
                    aria-pressed={answers[step] === answer}
                    key={answer.label}
                    onClick={() => chooseAnswer(answer)}
                  >
                    <span className="quiz-option-number">0{index + 1}</span>
                    <span>
                      <strong>{answer.label}</strong>
                      <small>{answer.note}</small>
                    </span>
                    <span className="quiz-option-mark" aria-hidden="true"></span>
                  </button>
                ))}
              </div>
              <div className="quiz-actions">
                <button className="quiz-back" type="button" onClick={() => setStep((current) => current - 1)} disabled={step === 0}>BACK</button>
                <button className="quiz-next" type="button" onClick={continueQuiz} disabled={!answers[step]}>
                  {step === questions.length - 1 ? 'REVEAL MY MATCH' : 'NEXT QUESTION'} <span aria-hidden="true">→</span>
                </button>
              </div>
            </>
          ) : (
            <div className="quiz-result" aria-live="polite">
              <p className="quiz-kicker">YOUR {result.category.toUpperCase()} MATCH IS</p>
              <h2>{result.label}</h2>
              <p className="quiz-result-note">{result.description}</p>
              <div className="quiz-result-actions">
                <a
                  className="quiz-next"
                  href={result.category === 'matcha' ? `${siteUrls.game}?blend=${encodeURIComponent(result.value)}` : `${siteUrls.home}#pour`}
                >
                  {result.category === 'matcha' ? 'WHISK THIS BLEND' : 'BACK TO THE MENU'} <span aria-hidden="true"></span>
                </a>
                <button className="quiz-back" type="button" onClick={startAgain}>TRY AGAIN</button>
              </div>
            </div>
          )}
        </div>
        <p className="quiz-footnote">every cup is a little different. if you’re still deciding, our team can help you find your pour</p>
      </section>
    </>
  )
}

function GalleryPage() {
  const moments = [
    { image: drinkImages.gallery647, alt: 'Guests spending time beside the drink maicha entrance', caption: 'your new place to disappear without going far' },
    { image: drinkImages.gallery7d4, alt: 'Friends sharing drinks around a café table', caption: 'come for the sips, and end up staying a while' },
    { image: drinkImages.gallery9b77, alt: 'The drink maicha café counter and seating area', caption: 'explore our lineup of beverages and find your new favourite go-to!' },
    { image: drinkImages.galleryCozy, alt: 'A guest finding a quiet corner at the café', caption: 'find your corner for solo dates and a creative breakthrough over a second cup' },
    { image: drinkImages.galleryD8, alt: 'Guests at the drink maicha counter', caption: 'come say hi' },
    { image: drinkImages.galleryD6, alt: 'A cold brew with layered foam', caption: 'cold brew with a little something on top, ours comes with a salted praline cloud foam' },
    { image: drinkImages.gallery792, alt: 'Guests relaxing in the drink maicha café', caption: null },
    { image: drinkImages.gallery8cd, alt: 'A cozy café corner with a laptop and drinks', caption: 'a cozy corner for your team or maybe the perfect space for your next community event, come find out' },
    { image: drinkImages.galleryImg6714, alt: 'A quiet seating nook at the drink maicha café', caption: 'made for a pause between plans' },
    { image: drinkImages.galleryImg7394, alt: 'Jasmine green tea with cheese foam beside a chocolate chip cookie', caption: 'the jasmine green tea with a salty sweet cheese foam and OG chocolate chip cookie' },
    { image: drinkImages.galleryImg7439, alt: 'A drink maicha café moment', caption: null },
    { image: drinkImages.galleryJoked, alt: 'Matcha preparation tools set out at the café', caption: 'every matcha at our Castle Street location is whisked to order, come explore the daily ritual' },
  ]

  return (
    <>
      <header className="gallery-intro">
        <p className="kicker">THE SPACE / THE WHISK / THE PEOPLE</p>
        <h1>A LITTLE LOOK<br /><em>AROUND</em></h1>
        <p>step into our castle street hideaway and catch a few moments from the gatherings, cups and creative afternoons that happen here</p>
      </header>
      <section className="gallery-grid" aria-label="Drink Maicha café and experiences gallery">
        {moments.map((moment, index) => (
          <figure className={`gallery-item gallery-item-${index + 1} reveal`} key={moment.image}>
            <ResponsiveImage
              image={moment.image}
              alt={moment.alt}
              sizes="(max-width: 600px) 48vw, (max-width: 1100px) 44vw, 29vw"
              loading={index < 3 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : undefined}
            />
            {moment.caption && <figcaption>{moment.caption}</figcaption>}
          </figure>
        ))}
      </section>
    </>
  )
}

function HeroSection() {
  return (
    <section className="hero" id="top">
      <BrushMark className="hero-brush-two" />
      <div className="hero-logo"><img src={drinkImages.logo} alt="drink maicha" /></div>
      <h1 className="hero-title">
        <span className="word">NEW AGE TEA &amp;</span><br />
        <span className="word">SPECIALTY BEVERAGES</span>
      </h1>
      <p className="hero-note">made for the curious,<br />the spontaneous &amp; anyone<br />craving something different</p>
      <ResponsiveImage
        image={drinkImages.matcha}
        className="hero-cup"
        alt="Iced matcha beverage"
        sizes="(max-width: 600px) 270px, (max-width: 1100px) 320px, 450px"
        loading="eager"
        fetchPriority="high"
        data-parallax
      />
      <img className="hero-mascot" src={drinkImages.heroMascot} alt="Drink Maicha mascot" loading="eager" decoding="async" />
      <a className="scroll-cue" href="#pour"><span>scroll</span><i /></a>
    </section>
  )
}

function PourSection() {
  return (
    <section className="pour" id="pour">
      <div className="pour-heading reveal">
        <h2>WHAT WE <em>POUR</em></h2>
      </div>
      <article className="pour-item matcha reveal">
        <div className="pour-item-visual">
          <ResponsiveImage image={drinkImages.matcha} alt="Iced matcha drink" sizes="(max-width: 600px) 92vw, (max-width: 1100px) 42vw, 32vw" loading="eager" fetchPriority="low" />
        </div>
        <div>
          <p className="pour-number">01 /</p>
          <h3>MATCHA</h3>
          <p>from our classic latte to signature matcha with jasmine milk tea and lychee. all our flavours are made in-house with only 100% real ingredients and 0 artificial additives</p>
        </div>
      </article>
      <article className="pour-item tea reveal">
        <div className="pour-item-visual">
          <ResponsiveImage image={drinkImages.tea} alt="Specialty tea drink" sizes="(max-width: 600px) 92vw, (max-width: 1100px) 42vw, 32vw" />
        </div>
        <div>
          <p className="pour-number">02 /</p>
          <h3>SPECIALTY<br />TEA</h3>
          <p>brewed oolong, earl grey black tea with a vanilla honey cloud foam maybe? or a jasmine limeaid on a hot day — warning: can be dangerously refreshing</p>
        </div>
      </article>
      <article className="pour-item coffee reveal">
        <div className="pour-item-visual">
          <ResponsiveImage image={drinkImages.coffee} alt="Iced coffee drink" sizes="(max-width: 600px) 92vw, (max-width: 1100px) 42vw, 32vw" />
        </div>
        <div>
          <p className="pour-number">03 /</p>
          <h3>COFFEE</h3>
          <p>espresso drinks, cold brew with a salted praline cloud foam, and seasonal flavours like banana cake. all our flavours are made in-house and are sure to keep you coming back</p>
        </div>
      </article>
    </section>
  )
}

function OrderOnline() {
  return (
    <section className="order-online" aria-labelledby="order-online-title">
      <div className="order-online-copy">
        <p className="kicker">YOUR CUP, YOUR CALL</p>
        <h2 id="order-online-title">ORDER<br /><em>ONLINE</em></h2>
        <p>find drink maicha on your favourite delivery app</p>
      </div>
      <div className="order-platforms">
        {['Swiggy', 'Zomato'].map((platform) => (
          <div className="order-platform" key={platform}>
            <span className="order-platform-number">{platform === 'Swiggy' ? '01' : '02'} / DELIVERY</span>
            <h3>{platform}</h3>
            <p>coming soon</p>
            <a
  className="delivery-button"
  href={platform === 'Swiggy' ? 'https://www.swiggy.com/' : 'https://www.zomato.com/'}
  target="_blank"
  rel="noopener noreferrer"
>
  Order on {platform} 
</a>
          </div>
        ))}
      </div>
    </section>
  )
}

function CustomerReviews() {
  const reviews = [
    {
      name: "Sheetal KN",
      text: "One of the most authentic matcha places in Bangalore. Absolutely love the calm ambience and amazing staff too."
    },
    {
      name: "Anna Pinto",
      text: "The absolute best matcha you'll ever have in Bangalore. Signature Matcha (10/10), Guiltea Pleasure (9/10), Coast Is Clear (9.5/10)."
    },
    {
      name: "Yogeatha",
      text: "One of the best matcha places in Bengaluru. Tons of options to customise and a very helpful barista. The place has a cozy ambience."
    },
    {
      name: "Thaniya R",
      text: "Beautiful and cozy cafe with very authentic matcha. The vibes are immaculate and the service is top tier."
    },
    {
      name: "Kota Vignesh Sharma",
      text: "Loved the strawberry matcha and Guiltea Please with the salted praline! The ceremonial matcha is 11/10."
    },
    {
      name: "Shantanu Goenka",
      text: "It reminds me of the matcha cafes in Japan, both in the quality of the drinks and the attention to detail in the ambience."
    },
    {
      name: "Soumyajeet Guha",
      text: "Probably the best matcha place near MG Road area, great taste with lactose-free options available."
    },
    {
      name: "Kartik S",
      text: "Excellent matcha, and I appreciated being able to choose the sweetness level!"
    },
    {
      name: "Srikar Teratipally",
      text: "The Earl Grey matcha was fantastic. So great to see something unique instead of the same old matcha options."
    },
    {
      name: "Ruzaina",
      text: "A lovely spot for matcha lovers, with a beautifully curated ambience and a calm, inviting atmosphere."
    }
  ];
const moveReview = (direction) => {
  const track = document.querySelector(".reviews-track");
  if (!track) return;

  const cards = Array.from(track.querySelectorAll(".review-card"));
  if (!cards.length) return;

  const trackRect = track.getBoundingClientRect();
  const trackCenter = trackRect.left + track.clientWidth / 2;

  let currentIndex = 0;
  let closestDistance = Infinity;

  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const distance = Math.abs(
      rect.left + rect.width / 2 - trackCenter
    );

    if (distance < closestDistance) {
      closestDistance = distance;
      currentIndex = index;
    }
  });

  const targetIndex = Math.max(
    0,
    Math.min(cards.length - 1, currentIndex + direction)
  );

  const target = cards[targetIndex];

  const left =
    target.getBoundingClientRect().left -
    trackRect.left +
    track.scrollLeft -
    (track.clientWidth - target.offsetWidth) / 2;

  track.scrollTo({
    left,
    behavior: "smooth"
  });
};


  return (
    <section className="customer-reviews" aria-labelledby="customer-reviews-title">
      <p className="kicker">A LITTLE LOVE FROM OUR COMMUNITY</p>
      <h2 id="customer-reviews-title">
        GOOD CUPS,<br />
        <em>KIND WORDS</em>
      </h2>

      <div className="reviews-heading">
  <p>a few words from the people who've stopped by</p>

  <div className="reviews-controls">
    <button
      className="review-arrow"
      aria-label="Previous reviews"
     onClick={() => moveReview(-1)}
    >
      ←
    </button>

    <button
      className="review-arrow"
      aria-label="Next reviews"
      onClick={() => moveReview(1)}
    >
      →
    </button>
  </div>
</div>

      <div className="reviews-track">
        {reviews.map((review, index) => (
          <article className="review-card" key={review.name}>
            <span className="review-number">
              0{index + 1} / CUSTOMER REVIEW
            </span>

            <div className="review-stars" aria-label="Google review">
              ★★★★★
            </div>

            <p className="review-text">"{review.text}"</p>

            <div className="review-author">
              <span>{review.name}</span>
              <small>GOOGLE REVIEW</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutStorySection() {
  return (
    <header className="about-story-intro" aria-labelledby="about-title">
      <div className="about-story-intro-copy">
        <p className="kicker">THE PEOPLE BEHIND THE POUR</p>
        <h1 id="about-title">A SLOW SIP<br /><em>IN A FAST WORLD</em></h1>
        <p>we’re an independent new age specialty tea &amp; matcha hideaway located on castle st, ashok nagar, dedicated to good beverages and better afternoons. we’re doing some interesting things with tea &amp; matcha. whisking with intention, brewing teas with character, coffee made well and seriously playful flavours. some familiar, some unexpected (in the best way), and a few you’ll wish you’d tried sooner</p>
        <a className="story-scroll-link" href="#about-beat-pause">SCROLL TO MEET US <span aria-hidden="true">↓</span></a>
      </div>
      <figure className="about-mascot-card">
        <img src={drinkImages.heroMascot} alt="The Drink Maicha mascot, with arms outstretched" loading="eager" decoding="async" />
        <figcaption>your little guide to the good stuff</figcaption>
      </figure>
    </header>
  )
}

const aboutStoryBeats = [
  {
    id: 'about-beat-pause',
    number: '01',
    title: 'FLAVOURS & INGREDIENTS YOU’LL ONLY FIND HERE',
    body: 'lychee and jasmine meet freshly whisked matcha. earl grey gets a chai twist. we play with familiar flavours to make drinks you’ll only find at drink maicha',
    imageSrc: drinkImages.aboutChapter1,
    alt: 'Tea tools set out for preparing a carefully whisked cup',
  },
  {
    id: 'about-beat-origin',
    number: '02',
    title: 'CUSTOM YET MADE FOR EVERYBODY',
    body: 'pick your sweetener and sweetness level — zero, low, medium or high. explore our vegan oat milk and dairy-free cloud foam options. there’s something for everybody',
    imageSrc: drinkImages.aboutChapter2,
    alt: 'Guests choosing drinks at the café counter',
  },
  {
    id: 'about-beat-flavour',
    number: '03',
    title: 'CUSTOMER FIRST',
    body: 'how we look after you matters as much as what we pour. if you’re new to matcha or torn between two drinks, we’ll ask what you like and help you find your cup. whether you’re popping in or staying a while, we want you to feel at home here',
    imageSrc: drinkImages.replacementCustomer,
    alt: 'A customer enjoying a drink from Drink Maicha',
  },
  {
    id: 'about-beat-your-cup',
    number: '04',
    title: 'THOUGHTFULLY SOURCED, PROPERLY WHISKED',
    body: 'we whisk every cup fresh, paying attention to texture, balance and the little details that make a great cup.',
    imageSrc: drinkImages.replacementWhisked,
    alt: 'A matcha drink being carefully prepared during a workshop',
  },
]

function MascotStory() {
  const storyRef = useRef(null)
  const [activeStory, setActiveStory] = useState(aboutStoryBeats[0].id)

  useEffect(() => {
    if (!storyRef.current) return undefined

    let frameId = 0
    const updateActiveStory = () => {
      frameId = 0
      const activationLine = window.innerHeight * 0.42
      const beats = Array.from(storyRef.current.querySelectorAll('.mascot-story-beat'))
        .map((beat) => ({ beat, rect: beat.getBoundingClientRect() }))
      if (!beats.length) return

      const activeBeat = beats.find(({ rect }) => rect.top <= activationLine && rect.bottom > activationLine)
        ?? beats.reduce((nearest, current) => {
          const distanceToLine = Math.min(
            Math.abs(current.rect.top - activationLine),
            Math.abs(current.rect.bottom - activationLine),
          )
          const nearestDistance = Math.min(
            Math.abs(nearest.rect.top - activationLine),
            Math.abs(nearest.rect.bottom - activationLine),
          )
          return distanceToLine < nearestDistance ? current : nearest
        }, beats[0])

      if (activeBeat) {
        setActiveStory((current) => current === activeBeat.beat.id ? current : activeBeat.beat.id)
      }
    }
    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveStory)
    }

    updateActiveStory()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  const activeIndex = Math.max(0, aboutStoryBeats.findIndex((beat) => beat.id === activeStory))
  const activeBeat = aboutStoryBeats[activeIndex]

  return (
    <section className="mascot-story" id="about-story" ref={storyRef} aria-label="The Drink Maicha story">
      <div className="mascot-story-rail">
        <p className="mascot-story-current" aria-live="polite">
          <span>CHAPTER {activeBeat.number}</span>
          {activeBeat.title}
        </p>
        <nav className="mascot-story-nav" aria-label="About story chapters">
          {aboutStoryBeats.map((beat) => (
            <a href={`#${beat.id}`} key={beat.id} aria-current={activeStory === beat.id ? 'step' : undefined}>
              <span>{beat.number}</span>{beat.title}
            </a>
          ))}
        </nav>
        <div
          className="mascot-story-progress"
          role="progressbar"
          aria-label="About story progress"
          aria-valuemin={1}
          aria-valuemax={aboutStoryBeats.length}
          aria-valuenow={activeIndex + 1}
          aria-valuetext={`Chapter ${activeIndex + 1} of ${aboutStoryBeats.length}: ${activeBeat.title}`}
          style={{ '--story-progress': `${((activeIndex + 1) / aboutStoryBeats.length) * 100}%` }}
        >
          <span />
        </div>
      </div>
      <div className="mascot-story-chapters">
        {aboutStoryBeats.map((beat) => (
          <article className="mascot-story-beat reveal" id={beat.id} key={beat.id}>
            <figure>
              {beat.imageSrc ? (
                <ResponsiveImage image={beat.imageSrc} alt={beat.alt} sizes="(max-width: 760px) 78vw, (max-width: 1100px) 38vw, 32vw" />
              ) : (
                <ResponsiveImage image={beat.image} alt={beat.alt} sizes="(max-width: 760px) 78vw, (max-width: 1100px) 38vw, 32vw" />
              )}
              <figcaption>{beat.number} / a little maicha moment</figcaption>
            </figure>
            <div className="mascot-story-copy">
              <p className="kicker">CHAPTER {beat.number}</p>
              <h2>{beat.title}</h2>
              <p>{beat.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function OriginSection() {
  return (
    <section className="origin">
      <BrushMark className="origin-brush" />
      <h2 className="origin-title reveal">OUR TEA, BY ORIGIN</h2>
      <div className="origin-layout">
        <div className="origin-copy reveal">
          <p><strong>Matcha</strong><br />our matcha is sourced from uji, kyoto. we blend yabukita for depth, saemidori for sweetness and okumidori for vivid colour and umami. the result is incredibly smooth, full-bodied, with a lingering sweetness</p>
          <p><strong>Tea</strong><br />we source our tea from india and neighbouring china. our whole-leaf assam earl grey is made with 100% natural bergamot oil, jasmine green tea from zhejiang, anhui and yunnan provinces in china and oolong tea from a historic darjeeling estate in the himalayan foothills</p>
        </div>
        <figure className="origin-photo origin-photo-main reveal" data-parallax>
          <ResponsiveImage image={drinkImages.origin} alt="Tea plantation" sizes="(max-width: 600px) 44vw, (max-width: 1100px) 40vw, 25vw" />
          <figcaption>where it all starts, the tea slopes</figcaption>
        </figure>
        <figure className="origin-photo origin-photo-hand reveal" data-parallax>
          <ResponsiveImage image={drinkImages.handMatcha} alt="Fresh tea leaves in hand" sizes="(max-width: 600px) 44vw, (max-width: 1100px) 40vw, 25vw" />
          <figcaption>handpicked &amp; stone-milled at source</figcaption>
        </figure>
      </div>
    </section>
  )
}

function SpaceSection({ prioritizeImages = false }) {
  const imageLoading = prioritizeImages ? 'eager' : 'lazy'

  return (
    <section className="space" id="space">
      <div className="space-collage">
        <figure className="space-a reveal"><ResponsiveImage image={drinkImages.interior1} alt="The café seating area" sizes="(max-width: 1100px) 34vw, 19vw" loading={imageLoading} fetchPriority={prioritizeImages ? 'low' : undefined} /></figure>
        <figure className="space-b reveal"><ResponsiveImage image={drinkImages.interior2} alt="The café counter" sizes="(max-width: 1100px) 40vw, 22vw" loading={imageLoading} fetchPriority={prioritizeImages ? 'low' : undefined} /></figure>
        <figure className="space-c reveal"><ResponsiveImage image={drinkImages.interior4} alt="A quiet café corner" sizes="(max-width: 1100px) 36vw, 24vw" loading={imageLoading} fetchPriority={prioritizeImages ? 'low' : undefined} /></figure>
        <figure className="space-d reveal"><ResponsiveImage image={drinkImages.interior8} alt="The café interior" sizes="(max-width: 1100px) 36vw, 24vw" loading={imageLoading} fetchPriority={prioritizeImages ? 'low' : undefined} /></figure>
      </div>
      <div className="space-copy reveal">
        <h2>THE SPACE</h2>
        <p>room for solo dates, long conversations, spontaneous catch-ups and unfinished to-do lists, for focused work and creative breakthroughs over a second cup</p>
      </div>
    </section>
  )
}

function WorkshopExperiencesSection() {
  const whatsappMessage =
    "hey —\ndrink maicha\nI am interested in enquiring about your workshops, could you please share more detail?\nthanks,\n[your name here]";
  const whatsappUrl = `https://wa.me/918884156365?text=${encodeURIComponent(whatsappMessage)}`;

  const workshops = [
    {
      number: "01",
      name: "THE DISCOVERY BAR",
      duration: "10 MINUTES",
      image: drinkImages.workshopDiscovery,
      alt: "Guests exploring matcha and making their own drinks",
      description:
        "a welcoming introduction to matcha & tea. discover the whisking or brewing ritual, see it prepared fresh and enjoy a drink"
    },
    {
      number: "02",
      name: "THE LAB",
      duration: "45 MINUTES",
      image: drinkImages.workshopLab,
      alt: "A hand whisking matcha in a bowl during the Matcha Lab",
      description:
        "get hands-on with tea & matcha preparation, explore flavour combinations and learn how to make your own cup"
    },
    {
      number: "03",
      name: "ALL IN GOOD TASTE / MASTERCLASS",
      duration: "60–90 MINUTES",
      image: drinkImages.workshopMasterclass,
      alt: "Participants learning to whisk matcha together",
      description:
        "explore tea & matcha origins, grades, tasting and preparation techniques in a deeper guided experience."
    }
  ];

  return (
    <section className="workshop-experiences" id="workshop-experiences">
      <div className="workshop-experiences-heading">
        <p className="kicker">A LITTLE MORE THAN JUST A CUP</p>
        <h2>LEARN IT<br /><em>WHISK IT</em></h2>
        <p>come curious. leave with a little more matcha knowledge and a good experience to remember</p>
      </div>

      <div className="workshop-experience-grid">
        {workshops.map((workshop) => (
          <article className="workshop-experience-card" key={workshop.number}>
            <div className="workshop-experience-image">
              <ResponsiveImage image={workshop.image} alt={workshop.alt} className={`workshop-card-image workshop-card-image-${workshop.number}`} sizes="(max-width: 600px) 92vw, (max-width: 900px) 45vw, 29vw" />
              <span>{workshop.number} / 03</span>
            </div>

            <div className="workshop-experience-content">
              <p className="workshop-experience-duration">{workshop.duration}</p>
              <h3>{workshop.name}</h3>
              <p className="workshop-experience-description">
                {workshop.description}
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="workshop-accommodation-note">whether you’re a beginner, a matcha enthusiast or experienced tea drinker — our workshops can be customised to accommodate all participants.</p>

      <div className="workshop-experiences-cta">
        <p>have a date in mind? let's plan your matcha moment</p>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          ENQUIRE ON WHATSAPP 
        </a>
      </div>
    </section>
  );
}

function CollaborationSection() {
  return (
    <section className="collaborate" id="collaborate" aria-labelledby="collab-title">
      <div className="collab-heading reveal">
        <h2 id="collab-title">BRAND<br /><em>COLLABORATIONS</em></h2>
        <p className="collab-heading-note">good ideas taste better together</p>
      </div>
      <div className="collab-list">
        <article className="collab-item reveal">
          <p className="collab-item-label">01 / FLAVOUR + BRAND</p>
          <h3>A DRINK MADE TOGETHER</h3>
          <p>develop a limited-run drink for your brand, from the flavour to visible branding to how we serve it</p>
        </article>
        <article className="collab-item reveal">
          <p className="collab-item-label">02 / LIVE EXPERIENCE</p>
          <h3>A LIVE MATCHA BAR</h3>
          <p>bring our whisking ritual to a launch, pop-up or team gathering. guests can watch their drink being made or participate in making their own unique drink with a variety of custom drink maicha flavours</p>
        </article>
      </div>
      <div className="collab-visual">
        <figure className="collab-live-photo reveal">
          <ResponsiveImage image={drinkImages.replacementLiveMatcha} alt="Fresh matcha being poured at a live bar" sizes="(max-width: 600px) 35vw, (max-width: 1100px) 34vw, 20vw" />
          <figcaption>LIVE MATCHA / ON THE POUR</figcaption>
        </figure>
        <figure className="collab-drink-shot collab-drink-matcha reveal">
          <ResponsiveImage image={drinkImages.replacementMatcha} alt="A matcha drink concept for a brand collaboration" sizes="(max-width: 600px) 28vw, (max-width: 1100px) 18vw, 15vw" />
          <figcaption>MATCHA / YOUR WAY</figcaption>
        </figure>
        <figure className="collab-drink-shot collab-drink-jasmine reveal">
          <ResponsiveImage image={drinkImages.collabJasmineLimeade} alt="A jasmine limeade flavour concept for a brand collaboration" sizes="(max-width: 600px) 28vw, (max-width: 1100px) 18vw, 15vw" />
          <figcaption>TEA BASED BEVERAGES</figcaption>
        </figure>
        <figure className="collab-stamp" aria-label="Your idea x our whisk">
          <ResponsiveImage image={drinkImages.replacementIdea} alt="Your idea x our whisk" sizes="92px" />
        </figure>
      </div>
    </section>
  )
}

function ExperienceIntro() {
  return (
    <section className="experience-intro">
      <p className="kicker">COME TOGETHER OVER A GOOD CUP</p>
      <h1>MAKE A MOMENT<br /><em>OF IT</em></h1>
      <p>from a tasting at the café to a live matcha bar for your next gathering, explore ways to share a little drink maicha</p>
      <a className="experience-jump" href="#enquire">TELL US WHAT YOU’RE PLANNING <span aria-hidden="true">↓</span></a>
    </section>
  )
}

function WorkshopFeature() {
  return (
    <section className="experience-workshop" aria-labelledby="experience-workshop-title">
      <div className="experience-workshop-copy">
        <p className="kicker">GATHER AT OUR SPACE</p>
        <h2 id="experience-workshop-title">MAKE ROOM<br /><em>TO CREATE</em></h2>
        <p>host a tasting, workshop or small community event at our castle street café. tell us about your gathering and we’ll explore what works for you</p>
      </div>
      <figure className="experience-workshop-photo">
        <ResponsiveImage image={drinkImages.workshopEvent} alt="Guests taking part in a creative workshop around a table" sizes="(max-width: 760px) 92vw, 46vw" />
        <figcaption>workshops / castle street</figcaption>
      </figure>
    </section>
  )
}

function EnquirySection() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Drink Maicha enquiry: ${formData.get('type')}`
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Enquiry type: ${formData.get('type')}`,
      '',
      formData.get('message'),
    ].join('\n')
    window.location.href = `mailto:emailmaicha@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="enquiry" id="enquire" aria-labelledby="enquiry-title">
      <div className="enquiry-copy">
        <p className="kicker">LET’S MAKE SOMETHING GOOD</p>
        <h2 id="enquiry-title">HAVE AN<br /><em>IDEA?</em></h2>
        <p>tell us a little about your event, collaboration, or promotional idea</p>
        <a href="mailto:emailmaicha@gmail.com">emailmaicha@gmail.com</a>
      </div>
      <form className="enquiry-form" onSubmit={handleSubmit}>
        <label>
          YOUR NAME
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          EMAIL ADDRESS
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          WHAT’S ON YOUR MIND?
          <select name="type" defaultValue="Café experience or gathering">
            <option>Café experience or gathering</option>
            <option>Brand collaboration</option>
            <option>Promotional partnership</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          A FEW DETAILS
          <textarea name="message" rows="4" required />
        </label>
        <button type="submit">OPEN EMAIL TO SEND <span aria-hidden="true"></span></button>
        <p>this opens your email app with the message details. nothing is submitted to a website</p>
      </form>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="footer" id="find">
      <div className="footer-top">
        <a href="mailto:emailmaicha@gmail.com">NEED A RECOMMENDATION?<br /><strong>EMAIL US</strong></a>
        <a href="https://www.instagram.com/drink.maicha/" target="_blank" rel="noreferrer">A GLIMPSE BEFORE YOU GO<br /><strong>@drink.maicha</strong></a>
      </div>
      <div className="footer-main">
        <div className="footer-invite">
          <p className="footer-kicker">CASTLE STREET</p>
          <h2 className="footer-title reveal">TAKE A<br /><em>DETOUR</em></h2>
          <p className="footer-copy reveal">the best things are rarely on the straight path. find our little corner, order something unexpected, and let the afternoon take it from there</p>
          <a className="footer-map-link" href="https://maps.app.goo.gl/TWHgutWCLyoWziK47?g_st=ic" target="_blank" rel="noopener noreferrer" aria-label="Get directions to drink maicha in Google Maps">
            <span>GET DIRECTIONS</span><b aria-hidden="true"></b>
          </a>
        </div>
        <div className="footer-visual">
          <figure className="footer-photo reveal" data-parallax>
            <ResponsiveImage image={drinkImages.interior2} alt="Inside the drink maicha café" sizes="(max-width: 600px) 86vw, (max-width: 1100px) 44vw, 470px" />
            <figcaption className="footer-photo-note">your afternoon looks good from here</figcaption>
          </figure>
        </div>
      </div>
      <div className="footer-bottom">
        <span>NO PLAN NEEDED / JUST SHOW UP &amp; COME SAY HI</span>
        <span>CASTLE STREET</span>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <HeroSection />
      <PourSection />
      <SpaceSection />
      <OrderOnline />
      <CustomerReviews />
    </>
  )
}

function AboutPage() {
  return (
    <>
      <AboutStorySection />
      <MascotStory />
      <OriginSection />
    </>
  )
}

function ExperiencesPage() {
  return (
    <>
      <ExperienceIntro />
      <SpaceSection prioritizeImages />
      <WorkshopFeature />
      <WorkshopExperiencesSection />
      <CollaborationSection />
      <EnquirySection />
    </>
  )
}

function GamePage() {
  return <MatchaMixer />
}

function RecommendationPage() {
  return <MatchaRecommendationPage />
}

function App() {
  const root = useRef(null)
  const path = window.location.pathname.replace(/\/+$/, '')
  const page = path === siteUrls.about.replace(/\/+$/, '')
    ? 'about'
    : path === siteUrls.experiences.replace(/\/+$/, '')
      ? 'experiences'
      : path === siteUrls.game.replace(/\/+$/, '')
        ? 'game'
        : path === siteUrls.gallery.replace(/\/+$/, '')
          ? 'gallery'
          : path === siteUrls.recommendation.replace(/\/+$/, '')
            ? 'recommendation'
            : 'home'

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const media = gsap.matchMedia(root.current)
    media.add({
      desktop: '(min-width: 1101px)',
      compact: '(max-width: 1100px)',
    }, ({ conditions }) => {
      const { desktop } = conditions

      if (root.current.querySelector('.hero-logo')) {
        gsap.from('.hero-logo', { y: 24, scale: 0.96, opacity: 0, duration: desktop ? 1 : 0.75, ease: 'power2.out' })
        gsap.from('.hero-title .word', { y: desktop ? 64 : 32, opacity: 0, stagger: 0.03, duration: desktop ? 0.9 : 0.65, delay: 0.2, ease: 'power2.out' })
        gsap.from('.hero-cup', { y: desktop ? 100 : 40, rotate: desktop ? 6 : 2, opacity: 0, duration: desktop ? 1.1 : 0.75, delay: 0.25, ease: 'power2.out' })
      }

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: desktop ? 48 : 20,
          opacity: 0,
          duration: desktop ? 0.85 : 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: desktop ? 'top 82%' : 'top 90%', once: true }
        })
      })

      if (desktop) {
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          gsap.to(el, {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 }
          })
        })
      }
    })
    return () => media.revert()
  }, [])

  const Page = page === 'about'
    ? AboutPage
    : page === 'experiences'
      ? ExperiencesPage
      : page === 'game'
        ? GamePage
        : page === 'gallery'
          ? GalleryPage
          : page === 'recommendation'
            ? RecommendationPage
            : HomePage

  return (
    <main ref={root}>
      <Navigation page={page} />
      <Page />
      <SiteFooter />
    </main>
  )
}

export default App
