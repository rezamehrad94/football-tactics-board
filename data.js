/* === Football Tactics Board - Data === */
/* Updated: December 3, 2026 */

const I18N = {
  fa: {
    appTitle: 'تخته تاکتیک',
    teamLabel: 'تیم',
    kitLabel: 'کیت',
    home: 'خانه',
    away: 'میهمان',
    third: 'سوم',
    coachLabel: 'سرمربی',
    formationLabel: 'آرایش',
    vertical: 'عمودی',
    horizontal: 'افقی',
    benchTitle: 'یاران جایگزین',
    notesTitle: 'یادداشت تاکتیکی',
    footerNote: 'آپدیت تا ۳ دسامبر ۲۰۲۶',
    benchGK: 'دروازه‌بان‌ها',
    benchDEF: 'مدافعان',
    benchMID: 'هافبک‌ها',
    benchFWD: 'مهاجمان'
  },
  en: {
    appTitle: 'Tactics Board',
    teamLabel: 'Team',
    kitLabel: 'Kit',
    home: 'Home',
    away: 'Away',
    third: 'Third',
    coachLabel: 'Coach',
    formationLabel: 'Formation',
    vertical: 'Vertical',
    horizontal: 'Horizontal',
    benchTitle: 'Substitutes',
    notesTitle: 'Tactical Notes',
    footerNote: 'Updated to Dec 3, 2026',
    benchGK: 'Goalkeepers',
    benchDEF: 'Defenders',
    benchMID: 'Midfielders',
    benchFWD: 'Forwards'
  }
};

/* Formation presets: positions on field (x%, y%) in vertical view
   GK at bottom (y=92), attack going up (y=15-25)
   FIFA pitch: 105 m long × 68 m wide */
const FORMATIONS = {
  '4-3-3': [
    { x: 50, y: 92, role: 'GK' },
    { x: 12, y: 75, role: 'LB' }, { x: 38, y: 78, role: 'CB' }, { x: 62, y: 78, role: 'CB' }, { x: 88, y: 75, role: 'RB' },
    { x: 28, y: 55, role: 'CM' }, { x: 50, y: 58, role: 'CM' }, { x: 72, y: 55, role: 'CM' },
    { x: 15, y: 22, role: 'LW' }, { x: 50, y: 18, role: 'ST' }, { x: 85, y: 22, role: 'RW' }
  ],
  '4-2-3-1': [
    { x: 50, y: 92, role: 'GK' },
    { x: 12, y: 75, role: 'LB' }, { x: 38, y: 78, role: 'CB' }, { x: 62, y: 78, role: 'CB' }, { x: 88, y: 75, role: 'RB' },
    { x: 35, y: 60, role: 'DM' }, { x: 65, y: 60, role: 'DM' },
    { x: 15, y: 38, role: 'LM' }, { x: 50, y: 40, role: 'CAM' }, { x: 85, y: 38, role: 'RM' },
    { x: 50, y: 18, role: 'ST' }
  ],
  '4-4-2': [
    { x: 50, y: 92, role: 'GK' },
    { x: 12, y: 75, role: 'LB' }, { x: 38, y: 78, role: 'CB' }, { x: 62, y: 78, role: 'CB' }, { x: 88, y: 75, role: 'RB' },
    { x: 12, y: 50, role: 'LM' }, { x: 38, y: 52, role: 'CM' }, { x: 62, y: 52, role: 'CM' }, { x: 88, y: 50, role: 'RM' },
    { x: 35, y: 22, role: 'ST' }, { x: 65, y: 22, role: 'ST' }
  ],
  '3-5-2': [
    { x: 50, y: 92, role: 'GK' },
    { x: 25, y: 78, role: 'CB' }, { x: 50, y: 80, role: 'CB' }, { x: 75, y: 78, role: 'CB' },
    { x: 8, y: 50, role: 'LWB' }, { x: 32, y: 55, role: 'CM' }, { x: 50, y: 58, role: 'CM' }, { x: 68, y: 55, role: 'CM' }, { x: 92, y: 50, role: 'RWB' },
    { x: 35, y: 22, role: 'ST' }, { x: 65, y: 22, role: 'ST' }
  ],
  '3-4-3': [
    { x: 50, y: 92, role: 'GK' },
    { x: 25, y: 78, role: 'CB' }, { x: 50, y: 80, role: 'CB' }, { x: 75, y: 78, role: 'CB' },
    { x: 12, y: 50, role: 'LM' }, { x: 38, y: 52, role: 'CM' }, { x: 62, y: 52, role: 'CM' }, { x: 88, y: 50, role: 'RM' },
    { x: 15, y: 22, role: 'LW' }, { x: 50, y: 18, role: 'ST' }, { x: 85, y: 22, role: 'RW' }
  ],
  '5-3-2': [
    { x: 50, y: 92, role: 'GK' },
    { x: 8, y: 72, role: 'LWB' }, { x: 28, y: 78, role: 'CB' }, { x: 50, y: 80, role: 'CB' }, { x: 72, y: 78, role: 'CB' }, { x: 92, y: 72, role: 'RWB' },
    { x: 28, y: 50, role: 'CM' }, { x: 50, y: 52, role: 'CM' }, { x: 72, y: 50, role: 'CM' },
    { x: 35, y: 22, role: 'ST' }, { x: 65, y: 22, role: 'ST' }
  ],
  '4-1-2-1-2': [
    { x: 50, y: 92, role: 'GK' },
    { x: 12, y: 75, role: 'LB' }, { x: 38, y: 78, role: 'CB' }, { x: 62, y: 78, role: 'CB' }, { x: 88, y: 75, role: 'RB' },
    { x: 50, y: 60, role: 'DM' },
    { x: 15, y: 45, role: 'LM' }, { x: 50, y: 35, role: 'CAM' }, { x: 85, y: 45, role: 'RM' },
    { x: 35, y: 18, role: 'ST' }, { x: 65, y: 18, role: 'ST' }
  ]
};

/* National teams — projected 2026 World Cup rosters */
const TEAMS = {
  arg: {
    name: { en: 'Argentina', fa: 'آرژانتین' },
    short: 'ARG', flag: '🇦🇷', federation: 'CONMEBOL',
    coach: { en: 'Lionel Scaloni', fa: 'لیونل اسکالونی' },
    formation: '4-3-3',
    kits: {
      home: { shirt: '#75AADB', shorts: '#0B0B0B', socks: '#FFFFFF', pattern: 'stripes-v', secondary: '#FFFFFF', accent: '#0B3D91' },
      away: { shirt: '#1C2B5A', shorts: '#FFFFFF', socks: '#1C2B5A', pattern: 'solid', secondary: '#FFFFFF', accent: '#75AADB' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#FFD700', pattern: 'solid', secondary: '#FFD700', accent: '#FFD700' }
    },
    starters: [
      { num: 23, role: 'GK', name: { en: 'E. Martínez', fa: 'ا. مارتینز' } },
      { num: 3, role: 'LB', name: { en: 'N. Tagliafico', fa: 'ن. تالیافیکو' } },
      { num: 13, role: 'CB', name: { en: 'C. Romero', fa: 'ک. رومرو' } },
      { num: 19, role: 'CB', name: { en: 'N. Otamendi', fa: 'ن. اوتامندی' } },
      { num: 26, role: 'RB', name: { en: 'N. Molina', fa: 'ن. مولینا' } },
      { num: 24, role: 'CM', name: { en: 'E. Fernández', fa: 'ا. فرناندز' } },
      { num: 7, role: 'CM', name: { en: 'R. De Paul', fa: 'ر. د پائول' } },
      { num: 20, role: 'CM', name: { en: 'A. Mac Allister', fa: 'ا. مک‌آلیستر' } },
      { num: 10, role: 'LW', name: { en: 'L. Messi', fa: 'ل. مسی' } },
      { num: 9, role: 'ST', name: { en: 'J. Álvarez', fa: 'خ. آلوارز' } },
      { num: 11, role: 'RW', name: { en: 'Á. Di María', fa: 'ا. دی ماریا' } }
    ],
    bench: [
      { num: 12, role: 'GK', name: { en: 'G. Rulli', fa: 'گ. رولی' } },
      { num: 4, role: 'CB', name: { en: 'G. Montiel', fa: 'گ. مونتیل' } },
      { num: 8, role: 'LB', name: { en: 'M. Acuña', fa: 'م. آکونیا' } },
      { num: 25, role: 'CB', name: { en: 'L. Martínez', fa: 'ل. مارتینز' } },
      { num: 5, role: 'DM', name: { en: 'L. Paredes', fa: 'ل. پاردس' } },
      { num: 18, role: 'CAM', name: { en: 'G. Lo Celso', fa: 'گ. لو سلزو' } },
      { num: 22, role: 'ST', name: { en: 'L. Martínez', fa: 'ل. مارتینز' } },
      { num: 17, role: 'LW', name: { en: 'A. Garnacho', fa: 'ا. گارناچو' } },
      { num: 15, role: 'RW', name: { en: 'N. González', fa: 'ن. گونزالس' } }
    ],
    notes: {
      fa: 'حملات از جناحین با همکاری مسی و دی ماریا، میان‌زمین پویا با فرناندز و مک‌آلیستر، دفاع فشار بالا.',
      en: 'Wing attacks via Messi and Di María; dynamic midfield with Fernández and Mac Allister; high-press defence.'
    }
  },
  bra: {
    name: { en: 'Brazil', fa: 'برزیل' },
    short: 'BRA', flag: '🇧🇷', federation: 'CONMEBOL',
    coach: { en: 'Dorival Júnior', fa: 'دوریوال جونیور' },
    formation: '4-2-3-1',
    kits: {
      home: { shirt: '#FFD700', shorts: '#1B4D9C', socks: '#FFFFFF', pattern: 'solid', secondary: '#1B4D9C', accent: '#009C3B' },
      away: { shirt: '#1B4D9C', shorts: '#FFFFFF', socks: '#1B4D9C', pattern: 'solid', secondary: '#FFFFFF', accent: '#FFD700' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#FFD700', pattern: 'stripes-v', secondary: '#FFD700', accent: '#009C3B' }
    },
    starters: [
      { num: 1, role: 'GK', name: { en: 'Alisson', fa: 'الیسون' } },
      { num: 2, role: 'RB', name: { en: 'Danilo', fa: 'دانیلو' } },
      { num: 3, role: 'CB', name: { en: 'É. Militão', fa: 'ا. میلیتائو' } },
      { num: 4, role: 'CB', name: { en: 'Marquinhos', fa: 'مارکینیوس' } },
      { num: 6, role: 'LB', name: { en: 'Wendell', fa: 'وندل' } },
      { num: 5, role: 'DM', name: { en: 'B. Guimarães', fa: 'ب. گیمارائس' } },
      { num: 8, role: 'DM', name: { en: 'L. Paquetá', fa: 'ل. پاکیتا' } },
      { num: 19, role: 'LM', name: { en: 'Vini Jr.', fa: 'وینی جونیور' } },
      { num: 10, role: 'CAM', name: { en: 'Rodrygo', fa: 'رودریگو' } },
      { num: 11, role: 'RM', name: { en: 'Raphinha', fa: 'رافینها' } },
      { num: 9, role: 'ST', name: { en: 'Endrick', fa: 'اندریک' } }
    ],
    bench: [
      { num: 12, role: 'GK', name: { en: 'Ederson', fa: 'ادرسون' } },
      { num: 14, role: 'CB', name: { en: 'G. Magalhães', fa: 'گ. ماگالیانس' } },
      { num: 16, role: 'LB', name: { en: 'Abner', fa: 'آبنر' } },
      { num: 17, role: 'RB', name: { en: 'Vanderson', fa: 'واندرسون' } },
      { num: 15, role: 'CM', name: { en: 'João Gomes', fa: 'ژوائو گومز' } },
      { num: 21, role: 'CAM', name: { en: 'André', fa: 'آندره' } },
      { num: 7, role: 'LW', name: { en: 'G. Martinelli', fa: 'گ. مارتینلی' } },
      { num: 20, role: 'ST', name: { en: 'Savinho', fa: 'ساوینیو' } },
      { num: 22, role: 'RW', name: { en: 'Antony', fa: 'آنتونی' } }
    ],
    notes: {
      fa: 'جناحین قدرتمند وینی و رافینها، میان‌زمین با بازی‌سازی گیمارائس، اندریک به عنوان مهاجم تک.',
      en: 'Powerful wings Vini Jr. and Raphinha; playmaking from Guimarães; Endrick as lone striker.'
    }
  },
  fra: {
    name: { en: 'France', fa: 'فرانسه' },
    short: 'FRA', flag: '🇫🇷', federation: 'UEFA',
    coach: { en: 'Didier Deschamps', fa: 'دیدیه دشان' },
    formation: '4-3-3',
    kits: {
      home: { shirt: '#1E3A8A', shorts: '#FFFFFF', socks: '#1E3A8A', pattern: 'solid', secondary: '#FFFFFF', accent: '#EF4444' },
      away: { shirt: '#FFFFFF', shorts: '#1E3A8A', socks: '#FFFFFF', pattern: 'solid', secondary: '#1E3A8A', accent: '#EF4444' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#1E3A8A', pattern: 'halves', secondary: '#1E3A8A', accent: '#FFD700' }
    },
    starters: [
      { num: 16, role: 'GK', name: { en: 'M. Maignan', fa: 'م. ماینان' } },
      { num: 5, role: 'RB', name: { en: 'J. Koundé', fa: 'ژ. کونده' } },
      { num: 4, role: 'CB', name: { en: 'W. Saliba', fa: 'و. سالیبا' } },
      { num: 18, role: 'CB', name: { en: 'D. Upamecano', fa: 'د. اوپامکانو' } },
      { num: 22, role: 'LB', name: { en: 'T. Hernández', fa: 'ت. ارناندز' } },
      { num: 8, role: 'CM', name: { en: 'A. Tchouaméni', fa: 'ا. چوآمنی' } },
      { num: 6, role: 'CM', name: { en: 'E. Camavinga', fa: 'ا. کاماوینگا' } },
      { num: 14, role: 'CM', name: { en: 'A. Rabiot', fa: 'ا. رابیو' } },
      { num: 7, role: 'LW', name: { en: 'K. Mbappé', fa: 'ک. امباپه' } },
      { num: 9, role: 'ST', name: { en: 'M. Thuram', fa: 'م. تورام' } },
      { num: 11, role: 'RW', name: { en: 'O. Dembélé', fa: 'ا. دمبله' } }
    ],
    bench: [
      { num: 1, role: 'GK', name: { en: 'B. Samba', fa: 'ب. سامبا' } },
      { num: 2, role: 'CB', name: { en: 'I. Konaté', fa: 'ا. کوناته' } },
      { num: 3, role: 'LB', name: { en: 'L. Hernández', fa: 'ل. ارناندز' } },
      { num: 17, role: 'RB', name: { en: 'J. Clauss', fa: 'ژ. کلوس' } },
      { num: 19, role: 'DM', name: { en: 'Y. Fofana', fa: 'ی. فوفانا' } },
      { num: 13, role: 'CAM', name: { en: 'W. Zaïre-Emery', fa: 'و. زائر امری' } },
      { num: 10, role: 'CAM', name: { en: 'M. Olise', fa: 'م. اولیسه' } },
      { num: 20, role: 'ST', name: { en: 'R. Kolo Muani', fa: 'ر. کولو موانی' } },
      { num: 21, role: 'LW', name: { en: 'B. Barcola', fa: 'ب. بارکولا' } }
    ],
    notes: {
      fa: 'حمله با سرعت امباپه و دمبله، میان‌زمین متعادل با چوآمنی و رابیو، سالیبا سنگ بنای دفاع.',
      en: 'Attack pace via Mbappé and Dembélé; balanced midfield with Tchouaméni and Rabiot; Saliba as defensive anchor.'
    }
  },
  eng: {
    name: { en: 'England', fa: 'انگلیس' },
    short: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', federation: 'UEFA',
    coach: { en: 'Thomas Tuchel', fa: 'توماس توخل' },
    formation: '4-2-3-1',
    kits: {
      home: { shirt: '#FFFFFF', shorts: '#0A1F44', socks: '#FFFFFF', pattern: 'solid', secondary: '#0A1F44', accent: '#DC2626' },
      away: { shirt: '#0A1F44', shorts: '#FFFFFF', socks: '#0A1F44', pattern: 'solid', secondary: '#FFFFFF', accent: '#DC2626' },
      third: { shirt: '#7C3AED', shorts: '#0A1F44', socks: '#7C3AED', pattern: 'stripes-h', secondary: '#FFFFFF', accent: '#FACC15' }
    },
    starters: [
      { num: 1, role: 'GK', name: { en: 'J. Pickford', fa: 'ج. پیکفورد' } },
      { num: 2, role: 'RB', name: { en: 'T. Alexander-Arnold', fa: 'ت. الکساندر-آرنولد' } },
      { num: 5, role: 'CB', name: { en: 'J. Stones', fa: 'ج. استونز' } },
      { num: 6, role: 'CB', name: { en: 'M. Guéhi', fa: 'م. گوی' } },
      { num: 12, role: 'LB', name: { en: 'L. Shaw', fa: 'ل. شاو' } },
      { num: 4, role: 'DM', name: { en: 'D. Rice', fa: 'د. رایس' } },
      { num: 8, role: 'DM', name: { en: 'J. Bellingham', fa: 'ج. بلینگام' } },
      { num: 17, role: 'LM', name: { en: 'B. Saka', fa: 'ب. ساکا' } },
      { num: 10, role: 'CAM', name: { en: 'P. Foden', fa: 'ف. فودن' } },
      { num: 7, role: 'RM', name: { en: 'A. Gordon', fa: 'ا. گوردون' } },
      { num: 9, role: 'ST', name: { en: 'H. Kane', fa: 'ه. کین' } }
    ],
    bench: [
      { num: 13, role: 'GK', name: { en: 'A. Ramsdale', fa: 'ا. رامزدیل' } },
      { num: 14, role: 'CB', name: { en: 'E. Konsa', fa: 'ا. کونسا' } },
      { num: 3, role: 'LB', name: { en: 'K. Walker', fa: 'ک. واکر' } },
      { num: 15, role: 'RB', name: { en: 'R. James', fa: 'ر. جیمز' } },
      { num: 16, role: 'CM', name: { en: 'C. Palmer', fa: 'ک. پالمر' } },
      { num: 19, role: 'CAM', name: { en: 'K. Mainoo', fa: 'ک. ماینو' } },
      { num: 11, role: 'LW', name: { en: 'M. Rashford', fa: 'م. رشفورد' } },
      { num: 20, role: 'ST', name: { en: 'I. Toney', fa: 'آ. تونی' } },
      { num: 21, role: 'RW', name: { en: 'J. Bowen', fa: 'ج. بوئن' } }
    ],
    notes: {
      fa: 'بلینگام نقش پیشرو، ساکا و گوردون روی جناحین، کین به عنوان تک‌مهاجم، رایس در پشت میان‌زمین.',
      en: 'Bellingham in advanced role; Saka and Gordon on wings; Kane as lone striker; Rice sitting midfield.'
    }
  },
  esp: {
    name: { en: 'Spain', fa: 'اسپانیا' },
    short: 'ESP', flag: '🇪🇸', federation: 'UEFA',
    coach: { en: 'Luis de la Fuente', fa: 'لوئیس د لا فوئنته' },
    formation: '4-3-3',
    kits: {
      home: { shirt: '#C8102E', shorts: '#1B3A6B', socks: '#C8102E', pattern: 'solid', secondary: '#1B3A6B', accent: '#FFD700' },
      away: { shirt: '#1B3A6B', shorts: '#FFFFFF', socks: '#1B3A6B', pattern: 'solid', secondary: '#FFFFFF', accent: '#C8102E' },
      third: { shirt: '#0B6E4F', shorts: '#0B0B0B', socks: '#0B6E4F', pattern: 'sash', secondary: '#FFD700', accent: '#FFFFFF' }
    },
    starters: [
      { num: 23, role: 'GK', name: { en: 'U. Simón', fa: 'ا. سیمون' } },
      { num: 2, role: 'RB', name: { en: 'D. Carvajal', fa: 'د. کاروخال' } },
      { num: 14, role: 'CB', name: { en: 'A. Laporte', fa: 'ا. لاپورته' } },
      { num: 5, role: 'CB', name: { en: 'R. Le Normand', fa: 'ر. لو نورماند' } },
      { num: 24, role: 'LB', name: { en: 'M. Cucurella', fa: 'م. کوکوریا' } },
      { num: 16, role: 'CM', name: { en: 'Rodri', fa: 'رودری' } },
      { num: 9, role: 'CM', name: { en: 'Gavi', fa: 'گاوی' } },
      { num: 20, role: 'CM', name: { en: 'Pedri', fa: 'پدری' } },
      { num: 19, role: 'LW', name: { en: 'L. Yamal', fa: 'ل. یامال' } },
      { num: 7, role: 'ST', name: { en: 'Á. Morata', fa: 'ا. موراتا' } },
      { num: 17, role: 'RW', name: { en: 'N. Williams', fa: 'ن. ویلیامز' } }
    ],
    bench: [
      { num: 1, role: 'GK', name: { en: 'D. Raya', fa: 'د. رایا' } },
      { num: 3, role: 'CB', name: { en: 'P. Torres', fa: 'پ. تورس' } },
      { num: 12, role: 'LB', name: { en: 'A. Grimaldo', fa: 'ا. گریمالدو' } },
      { num: 18, role: 'RB', name: { en: 'J. Navas', fa: 'خ. ناواس' } },
      { num: 6, role: 'DM', name: { en: 'M. Zubimendi', fa: 'م. زوبیمندی' } },
      { num: 8, role: 'CAM', name: { en: 'F. Ruiz', fa: 'ف. رویز' } },
      { num: 10, role: 'CAM', name: { en: 'D. Olmo', fa: 'د. اولمو' } },
      { num: 11, role: 'ST', name: { en: 'F. Torres', fa: 'ف. تورس' } },
      { num: 21, role: 'LW', name: { en: 'M. Oyarzabal', fa: 'م. اویارزابال' } }
    ],
    notes: {
      fa: 'تیکی‌تاکا مدرن با رودری و پدری، جناحین جوان یامال و ویلیامز، حملات از عمق با گاوی و اولمو.',
      en: 'Modern tiki-taka via Rodri and Pedri; young wings Yamal and Williams; inside runs from Gavi and Olmo.'
    }
  },
  ger: {
    name: { en: 'Germany', fa: 'آلمان' },
    short: 'GER', flag: '🇩🇪', federation: 'UEFA',
    coach: { en: 'Julian Nagelsmann', fa: 'یولیان ناگلزمن' },
    formation: '4-2-3-1',
    kits: {
      home: { shirt: '#FFFFFF', shorts: '#0B0B0B', socks: '#FFFFFF', pattern: 'solid', secondary: '#0B0B0B', accent: '#D4AF37' },
      away: { shirt: '#0A4D9C', shorts: '#FFFFFF', socks: '#0A4D9C', pattern: 'gradient', secondary: '#FFFFFF', accent: '#D4AF37' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#D4AF37', pattern: 'sash', secondary: '#D4AF37', accent: '#FFFFFF' }
    },
    starters: [
      { num: 1, role: 'GK', name: { en: 'M. Neuer', fa: 'م. نویر' } },
      { num: 6, role: 'RB', name: { en: 'J. Kimmich', fa: 'ج. کیمیخ' } },
      { num: 2, role: 'CB', name: { en: 'A. Rüdiger', fa: 'ا. رودیگر' } },
      { num: 4, role: 'CB', name: { en: 'J. Tah', fa: 'ج. تاه' } },
      { num: 18, role: 'LB', name: { en: 'D. Raum', fa: 'د. رائوم' } },
      { num: 8, role: 'DM', name: { en: 'R. Andrich', fa: 'ر. آندریش' } },
      { num: 21, role: 'DM', name: { en: 'İ. Gündoğan', fa: 'ا. گوندوغان' } },
      { num: 10, role: 'LM', name: { en: 'L. Sané', fa: 'ل. سانه' } },
      { num: 14, role: 'CAM', name: { en: 'J. Musiala', fa: 'ج. موسیالا' } },
      { num: 7, role: 'RM', name: { en: 'F. Wirtz', fa: 'ف. ویرتس' } },
      { num: 9, role: 'ST', name: { en: 'K. Havertz', fa: 'ک. هاورتس' } }
    ],
    bench: [
      { num: 12, role: 'GK', name: { en: 'M. ter Stegen', fa: 'م. تر اشتگن' } },
      { num: 3, role: 'CB', name: { en: 'N. Schlotterbeck', fa: 'ن. شلوتربک' } },
      { num: 16, role: 'LB', name: { en: 'B. Henrichs', fa: 'ب. هنریکس' } },
      { num: 17, role: 'RB', name: { en: 'W. Anton', fa: 'و. آنتون' } },
      { num: 15, role: 'CM', name: { en: 'P. Groß', fa: 'پ. گروس' } },
      { num: 19, role: 'CAM', name: { en: 'D. Undav', fa: 'د. اونداف' } },
      { num: 11, role: 'LW', name: { en: 'S. Gnabry', fa: 'ز. گنابری' } },
      { num: 13, role: 'ST', name: { en: 'N. Füllkrug', fa: 'ن. فولکروگ' } },
      { num: 20, role: 'RW', name: { en: 'M. Beier', fa: 'م. بایر' } }
    ],
    notes: {
      fa: 'میان‌زمین پویا با موسیالا و ویرتس، حملات از جناح با سانه، کیمیخ در نقش دگرست هجومی.',
      en: 'Dynamic midfield with Musiala and Wirtz; wing attacks via Sané; Kimmich in inverted fullback role.'
    }
  },
  por: {
    name: { en: 'Portugal', fa: 'پرتغال' },
    short: 'POR', flag: '🇵🇹', federation: 'UEFA',
    coach: { en: 'Roberto Martínez', fa: 'روبرتو مارتینز' },
    formation: '4-3-3',
    kits: {
      home: { shirt: '#C8102E', shorts: '#006600', socks: '#C8102E', pattern: 'solid', secondary: '#006600', accent: '#FFD700' },
      away: { shirt: '#FFFFFF', shorts: '#006600', socks: '#FFFFFF', pattern: 'solid', secondary: '#006600', accent: '#C8102E' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#006600', pattern: 'halves', secondary: '#006600', accent: '#FFD700' }
    },
    starters: [
      { num: 22, role: 'GK', name: { en: 'D. Costa', fa: 'د. کاستا' } },
      { num: 5, role: 'RB', name: { en: 'J. Cancelo', fa: 'ژ. کانسلو' } },
      { num: 4, role: 'CB', name: { en: 'R. Dias', fa: 'ر. دیاس' } },
      { num: 13, role: 'CB', name: { en: 'A. Silva', fa: 'ا. سیلوا' } },
      { num: 19, role: 'LB', name: { en: 'N. Mendes', fa: 'ن. مندز' } },
      { num: 14, role: 'CM', name: { en: 'J. Palhinha', fa: 'ژ. پالینیا' } },
      { num: 6, role: 'CM', name: { en: 'Vitinha', fa: 'ویتینیا' } },
      { num: 8, role: 'CM', name: { en: 'B. Fernandes', fa: 'ب. فرناندز' } },
      { num: 7, role: 'LW', name: { en: 'C. Ronaldo', fa: 'ک. رونالدو' } },
      { num: 9, role: 'ST', name: { en: 'G. Ramos', fa: 'گ. راموس' } },
      { num: 11, role: 'RW', name: { en: 'R. Leão', fa: 'ر. لائو' } }
    ],
    bench: [
      { num: 1, role: 'GK', name: { en: 'R. Patrício', fa: 'ر. پاتریسیو' } },
      { num: 2, role: 'CB', name: { en: 'G. Inácio', fa: 'گ. ایناسیو' } },
      { num: 3, role: 'LB', name: { en: 'D. Dalot', fa: 'د. دالوت' } },
      { num: 12, role: 'RB', name: { en: 'N. Semedo', fa: 'ن. سمدو' } },
      { num: 16, role: 'DM', name: { en: 'R. Neves', fa: 'ر. نوز' } },
      { num: 18, role: 'CAM', name: { en: 'J. Neves', fa: 'ژ. نوز' } },
      { num: 10, role: 'CAM', name: { en: 'B. Silva', fa: 'ب. سیلوا' } },
      { num: 15, role: 'ST', name: { en: 'D. Jota', fa: 'د. ژوتا' } },
      { num: 21, role: 'LW', name: { en: 'P. Neto', fa: 'پ. نتو' } }
    ],
    notes: {
      fa: 'حمله از جناحین با لائو و رونالدو، میان‌زمین با کنترل ب. فرناندز و ویتینیا، دیاس سنگ دفاع.',
      en: 'Wing attacks with Leão and Ronaldo; midfield control from B. Fernandes and Vitinha; Dias as defensive rock.'
    }
  },
  ita: {
    name: { en: 'Italy', fa: 'ایتالیا' },
    short: 'ITA', flag: '🇮🇹', federation: 'UEFA',
    coach: { en: 'Luciano Spalletti', fa: 'لوچیانو اسپالتی' },
    formation: '4-3-3',
    kits: {
      home: { shirt: '#1E40AF', shorts: '#FFFFFF', socks: '#1E40AF', pattern: 'solid', secondary: '#FFFFFF', accent: '#FFD700' },
      away: { shirt: '#FFFFFF', shorts: '#1E40AF', socks: '#FFFFFF', pattern: 'solid', secondary: '#1E40AF', accent: '#FFD700' },
      third: { shirt: '#0B6E4F', shorts: '#0B0B0B', socks: '#0B6E4F', pattern: 'stripes-v', secondary: '#FFD700', accent: '#FFFFFF' }
    },
    starters: [
      { num: 21, role: 'GK', name: { en: 'G. Donnarumma', fa: 'گ. دوناروما' } },
      { num: 2, role: 'RB', name: { en: 'G. Di Lorenzo', fa: 'ج. دی لورنتزو' } },
      { num: 23, role: 'CB', name: { en: 'A. Bastoni', fa: 'ا. باستونی' } },
      { num: 6, role: 'CB', name: { en: 'A. Buongiorno', fa: 'ا. بوئنجورنو' } },
      { num: 3, role: 'LB', name: { en: 'F. Dimarco', fa: 'ف. دیمارکو' } },
      { num: 16, role: 'CM', name: { en: 'Jorginho', fa: 'ژورژینیو' } },
      { num: 8, role: 'CM', name: { en: 'N. Barella', fa: 'ن. بارلا' } },
      { num: 18, role: 'CM', name: { en: 'D. Frattesi', fa: 'د. فراتزی' } },
      { num: 14, role: 'LW', name: { en: 'F. Chiesa', fa: 'ف. کیهزا' } },
      { num: 9, role: 'ST', name: { en: 'M. Retegui', fa: 'م. رتگی' } },
      { num: 17, role: 'RW', name: { en: 'M. Zaccagni', fa: 'م. زاکانی' } }
    ],
    bench: [
      { num: 1, role: 'GK', name: { en: 'A. Meret', fa: 'ا. مرت' } },
      { num: 5, role: 'CB', name: { en: 'G. Scalvini', fa: 'گ. اسکالوینی' } },
      { num: 13, role: 'LB', name: { en: 'R. Bellanova', fa: 'ر. بلانوا' } },
      { num: 19, role: 'RB', name: { en: 'M. Darmian', fa: 'م. داریان' } },
      { num: 7, role: 'DM', name: { en: 'B. Cristante', fa: 'ب. کریستانته' } },
      { num: 10, role: 'CAM', name: { en: 'L. Pellegrini', fa: 'ل. پلگرینی' } },
      { num: 20, role: 'CAM', name: { en: 'S. Tonali', fa: 'س. تونالی' } },
      { num: 11, role: 'ST', name: { en: 'G. Raspadori', fa: 'ج. راپادوری' } },
      { num: 22, role: 'LW', name: { en: 'W. Gnonto', fa: 'و. نینتو' } }
    ],
    notes: {
      fa: 'میان‌زمین سه‌نفره با بارلا و فراتزی، جناحین کیهزا و زاکانی، بازی‌سازی با ژورژینیو.',
      en: 'Three-man midfield with Barella and Frattesi; wings Chiesa and Zaccagni; playmaking via Jorginho.'
    }
  },
  ned: {
    name: { en: 'Netherlands', fa: 'هلند' },
    short: 'NED', flag: '🇳🇱', federation: 'UEFA',
    coach: { en: 'Ronald Koeman', fa: 'رونالد کویمن' },
    formation: '3-4-3',
    kits: {
      home: { shirt: '#F26B21', shorts: '#0B0B0B', socks: '#F26B21', pattern: 'solid', secondary: '#0B0B0B', accent: '#FFFFFF' },
      away: { shirt: '#0B3D91', shorts: '#FFFFFF', socks: '#0B3D91', pattern: 'solid', secondary: '#FFFFFF', accent: '#F26B21' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#F26B21', pattern: 'sash', secondary: '#F26B21', accent: '#FFFFFF' }
    },
    starters: [
      { num: 1, role: 'GK', name: { en: 'B. Verbruggen', fa: 'ب. فربروگن' } },
      { num: 4, role: 'CB', name: { en: 'V. van Dijk', fa: 'و. فان دایک' } },
      { num: 6, role: 'CB', name: { en: 'M. de Ligt', fa: 'م. د لیخت' } },
      { num: 5, role: 'CB', name: { en: 'N. Aké', fa: 'ن. آکه' } },
      { num: 22, role: 'LM', name: { en: 'F. de Jong', fa: 'ف. دی یونگ' } },
      { num: 14, role: 'CM', name: { en: 'X. Simons', fa: 'خا. سیمونز' } },
      { num: 20, role: 'CM', name: { en: 'T. Reijnders', fa: 'ت. ریندرس' } },
      { num: 9, role: 'RM', name: { en: 'D. Dumfries', fa: 'د. دامفریس' } },
      { num: 11, role: 'LW', name: { en: 'C. Gakpo', fa: 'ک. هاکپو' } },
      { num: 10, role: 'ST', name: { en: 'M. Depay', fa: 'م. دیپای' } },
      { num: 7, role: 'RW', name: { en: 'D. Malen', fa: 'د. مالن' } }
    ],
    bench: [
      { num: 13, role: 'GK', name: { en: 'M. Flekken', fa: 'م. فلکن' } },
      { num: 2, role: 'CB', name: { en: 'L. Geertruida', fa: 'ل. خرترویدا' } },
      { num: 17, role: 'CB', name: { en: 'M. van de Ven', fa: 'م. فان در ون' } },
      { num: 15, role: 'LB', name: { en: 'J. Hato', fa: 'ج. هاتو' } },
      { num: 16, role: 'DM', name: { en: 'R. Gravenberch', fa: 'ر. خرافنبرخ' } },
      { num: 8, role: 'CAM', name: { en: 'J. Veerman', fa: 'ژ. ویرمن' } },
      { num: 18, role: 'ST', name: { en: 'W. Weghorst', fa: 'و. خورست' } },
      { num: 19, role: 'ST', name: { en: 'B. Brobbey', fa: 'ب. بروبی' } },
      { num: 21, role: 'RW', name: { en: 'N. Lang', fa: 'ن. لانگ' } }
    ],
    notes: {
      fa: 'دفاع سه‌نفره با فان دایک، جناح‌های هجومی هاکپو و مالن، دی یونگ در نقش بازی‌ساز.',
      en: 'Three-back with Van Dijk; attacking wings Gakpo and Malen; De Jong as orchestrator.'
    }
  },
  cro: {
    name: { en: 'Croatia', fa: 'کرواسی' },
    short: 'CRO', flag: '🇭🇷', federation: 'UEFA',
    coach: { en: 'Zlatko Dalić', fa: 'زلاتکو دالیچ' },
    formation: '4-3-3',
    kits: {
      home: { shirt: '#C8102E', shorts: '#FFFFFF', socks: '#C8102E', pattern: 'checker', secondary: '#FFFFFF', accent: '#1B3A6B' },
      away: { shirt: '#1B3A6B', shorts: '#FFFFFF', socks: '#1B3A6B', pattern: 'solid', secondary: '#FFFFFF', accent: '#C8102E' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#C8102E', pattern: 'checker', secondary: '#C8102E', accent: '#FFFFFF' }
    },
    starters: [
      { num: 1, role: 'GK', name: { en: 'D. Livaković', fa: 'د. لیواکوویچ' } },
      { num: 22, role: 'RB', name: { en: 'J. Juranović', fa: 'ژ. یورانوویچ' } },
      { num: 20, role: 'CB', name: { en: 'J. Gvardiol', fa: 'ژ. گواردیول' } },
      { num: 6, role: 'CB', name: { en: 'M. Pongračić', fa: 'م. پونگراچیچ' } },
      { num: 19, role: 'LB', name: { en: 'B. Sosa', fa: 'ب. سوسا' } },
      { num: 11, role: 'CM', name: { en: 'M. Kovačić', fa: 'م. کوواچیچ' } },
      { num: 10, role: 'CM', name: { en: 'L. Modrić', fa: 'ل. مودریچ' } },
      { num: 15, role: 'CM', name: { en: 'L. Majer', fa: 'ل. ماجر' } },
      { num: 4, role: 'LW', name: { en: 'I. Perišić', fa: 'ای. پریشیچ' } },
      { num: 9, role: 'ST', name: { en: 'A. Kramarić', fa: 'ا. کراماریچ' } },
      { num: 7, role: 'RW', name: { en: 'M. Pjaca', fa: 'م. پیاکا' } }
    ],
    bench: [
      { num: 12, role: 'GK', name: { en: 'I. Ivušić', fa: 'ای. ایووسیچ' } },
      { num: 2, role: 'CB', name: { en: 'D. Vida', fa: 'د. ویدا' } },
      { num: 3, role: 'LB', name: { en: 'J. Stanišić', fa: 'ژ. استانیشیچ' } },
      { num: 5, role: 'RB', name: { en: 'M. Šutalo', fa: 'م. شوتالو' } },
      { num: 8, role: 'DM', name: { en: 'L. Sučić', fa: 'ل. سوچیچ' } },
      { num: 14, role: 'CAM', name: { en: 'N. Vlašić', fa: 'ن. ولاشیچ' } },
      { num: 16, role: 'CAM', name: { en: 'M. Baturina', fa: 'م. باتورینا' } },
      { num: 13, role: 'ST', name: { en: 'A. Budimir', fa: 'ا. بودیمیر' } },
      { num: 17, role: 'LW', name: { en: 'I. Matanović', fa: 'ای. ماتانوویچ' } }
    ],
    notes: {
      fa: 'کنترل میان‌زمین با مودریچ و کوواچیچ، حملات از جناح با پریشیچ، گواردیول در دفاع.',
      en: 'Midfield control with Modrić and Kovačić; wing attacks via Perišić; Gvardiol in defence.'
    }
  },
  bel: {
    name: { en: 'Belgium', fa: 'بلژیک' },
    short: 'BEL', flag: '🇧🇪', federation: 'UEFA',
    coach: { en: 'Domenico Tedesco', fa: 'دومنیکو تدسکو' },
    formation: '3-4-3',
    kits: {
      home: { shirt: '#C8102E', shorts: '#C8102E', socks: '#C8102E', pattern: 'solid', secondary: '#FFD700', accent: '#0B0B0B' },
      away: { shirt: '#FFFFFF', shorts: '#FFFFFF', socks: '#FFFFFF', pattern: 'solid', secondary: '#C8102E', accent: '#0B0B0B' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#FFD700', pattern: 'sash', secondary: '#FFD700', accent: '#C8102E' }
    },
    starters: [
      { num: 1, role: 'GK', name: { en: 'T. Courtois', fa: 'ت. کورتوا' } },
      { num: 5, role: 'CB', name: { en: 'W. Faes', fa: 'و. فائس' } },
      { num: 4, role: 'CB', name: { en: 'A. Theate', fa: 'آ. تت' } },
      { num: 15, role: 'CB', name: { en: 'Z. Debast', fa: 'ز. دباست' } },
      { num: 22, role: 'LM', name: { en: 'M. De Cuyper', fa: 'م. دی کویپر' } },
      { num: 8, role: 'CM', name: { en: 'Y. Tielemans', fa: 'ی. تیلمانس' } },
      { num: 6, role: 'CM', name: { en: 'A. Onana', fa: 'ا. اونانا' } },
      { num: 21, role: 'RM', name: { en: 'T. Castagne', fa: 'ت. کاستان' } },
      { num: 7, role: 'LW', name: { en: 'J. Doku', fa: 'ژ. دوکو' } },
      { num: 9, role: 'ST', name: { en: 'R. Lukaku', fa: 'ر. لوکاکو' } },
      { num: 10, role: 'RW', name: { en: 'L. Trossard', fa: 'ل. تروسار' } }
    ],
    bench: [
      { num: 12, role: 'GK', name: { en: 'M. Sels', fa: 'م. سلز' } },
      { num: 2, role: 'CB', name: { en: 'J. Vertonghen', fa: 'ژ. فرتوگن' } },
      { num: 16, role: 'LB', name: { en: 'A. Vranckx', fa: 'آ. فرانکس' } },
      { num: 19, role: 'RB', name: { en: 'T. Alderweireld', fa: 'ت. الدرویرلد' } },
      { num: 14, role: 'DM', name: { en: 'O. Mangala', fa: 'ا. منگالا' } },
      { num: 18, role: 'CAM', name: { en: 'C. De Ketelaere', fa: 'ش. دی کتلر' } },
      { num: 11, role: 'CAM', name: { en: 'K. De Bruyne', fa: 'ک. دی بروینه' } },
      { num: 17, role: 'ST', name: { en: 'L. Openda', fa: 'ل. اوپندا' } },
      { num: 20, role: 'LW', name: { en: 'D. Lukebakio', fa: 'د. لوکه‌بائو' } }
    ],
    notes: {
      fa: 'دفاع سه‌نفره، جناح‌های سریع دوکو و تروسار، دی بروینه بازی‌ساز هجومی.',
      en: 'Three-back; fast wings Doku and Trossard; De Bruyne as attacking playmaker.'
    }
  },
  irn: {
    name: { en: 'Iran', fa: 'ایران' },
    short: 'IRN', flag: '🇮🇷', federation: 'AFC',
    coach: { en: 'Amir Ghalenoei', fa: 'امیر قلعه‌نویی' },
    formation: '4-2-3-1',
    kits: {
      home: { shirt: '#FFFFFF', shorts: '#FFFFFF', socks: '#FFFFFF', pattern: 'solid', secondary: '#C8102E', accent: '#006233' },
      away: { shirt: '#C8102E', shorts: '#0B0B0B', socks: '#C8102E', pattern: 'solid', secondary: '#FFFFFF', accent: '#006233' },
      third: { shirt: '#0B0B0B', shorts: '#0B0B0B', socks: '#006233', pattern: 'sash', secondary: '#006233', accent: '#FFFFFF' }
    },
    starters: [
      { num: 1, role: 'GK', name: { en: 'A. Beiranvand', fa: 'ا. بیرانوند' } },
      { num: 3, role: 'RB', name: { en: 'S. Moharrami', fa: 'ص. محرمی' } },
      { num: 4, role: 'CB', name: { en: 'S. Khalilzadeh', fa: 'ش. خلیل‌زاده' } },
      { num: 5, role: 'CB', name: { en: 'M. Hosseini', fa: 'م. حسینی' } },
      { num: 23, role: 'LB', name: { en: 'M. Mohammadi', fa: 'م. محمدی' } },
      { num: 6, role: 'DM', name: { en: 'S. Ezatolahi', fa: 'س. عزت‌اللهی' } },
      { num: 8, role: 'DM', name: { en: 'A. Nourollahi', fa: 'ا. نوراللهی' } },
      { num: 21, role: 'LM', name: { en: 'M. Ghayedi', fa: 'م. غیبی' } },
      { num: 10, role: 'CAM', name: { en: 'A. Jahanbakhsh', fa: 'ا. جهانبخش' } },
      { num: 7, role: 'RM', name: { en: 'R. Rezaeian', fa: 'ر. رضاییان' } },
      { num: 9, role: 'ST', name: { en: 'M. Taremi', fa: 'م. طارمی' } }
    ],
    bench: [
      { num: 22, role: 'GK', name: { en: 'P. Niazmand', fa: 'پ. نیازمند' } },
      { num: 2, role: 'CB', name: { en: 'P. Ghafouri', fa: 'پ. قفوری' } },
      { num: 13, role: 'LB', name: { en: 'H. Hardani', fa: 'ح. هردانی' } },
      { num: 18, role: 'RB', name: { en: 'A. Aghasi', fa: 'ا. آقاسی' } },
      { num: 14, role: 'CM', name: { en: 'S. Ghoddos', fa: 'س. قدوس' } },
      { num: 16, role: 'CAM', name: { en: 'O. Noorafkan', fa: 'ا. نورافکن' } },
      { num: 11, role: 'ST', name: { en: 'S. Azmoun', fa: 'س. ازمون' } },
      { num: 19, role: 'LW', name: { en: 'A. Sayyadmanesh', fa: 'ا. سیدمنش' } },
      { num: 20, role: 'RW', name: { en: 'S. Karimi', fa: 'س. کریمی' } }
    ],
    notes: {
      fa: 'دفاع فشرده با پرس عزت‌اللهی و نوراللهی، جناح‌های سریع غیبی و رضاییان، طارمی به عنوان مهاجم هدف.',
      en: 'Compact defence with Ezatolahi and Nourollahi pressing; fast wings Ghayedi and Rezaeian; Taremi as target striker.'
    }
  }
};

window.FTB_DATA = { I18N, FORMATIONS, TEAMS };
