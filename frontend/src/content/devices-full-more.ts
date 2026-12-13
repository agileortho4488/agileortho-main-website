// Device pages added 13-Dec-2026 from the coverage check: device types we supply that had no page.
// Each object is merged over the master row in devices.ts by slug. Generic names only. No maker names, no prices.
// General ranges only; "varies by maker" where a size is not common to all makers. Not medical advice.
import type { Device } from './devices';

const ADDED = '2026-12-13';
const NOTE = 'Delivery note';
const LOT_PACK = 'Lot number and expiry date printed on each pack';
const PACKS = 'Each pack is sealed, dry and in date.';
const CSSD = 'Single-use items in sealed sterile packs are used as packed and never re-sterilised. Your CSSD cleans and sterilises the reusable items before each use. Check each label.';

export const devicesFull_more: Device[] = [
  // ---------------- Cardiac surgery ----------------
  {
    slug: 'temporary-pacing-wire',
    name: 'Temporary pacing wire',
    alsoCalled: ['epicardial pacing wire', 'temporary pacing electrode', 'heart wire', 'pacing lead'],
    department: 'cardiac-surgery',
    family: 'Temporary pacing',
    short: 'A temporary pacing wire is a thin insulated wire that the surgeon stitches to the surface of the heart at the end of open-heart surgery, so an outside pacemaker can control the heart rate for a few days.',
    whyUsed: [
      'After open-heart surgery the heart rate can be too slow or irregular for a short time. A temporary pacing wire lets the team pace the heart from outside the body.',
      'The treating surgeon decides how many wires go on, and where (on the atrium, the ventricle or both).',
    ],
    howUsed: [
      'Before the chest is closed, the surgeon stitches the bare end of the wire to the surface of the heart with the small curved needle.',
      'The surgeon brings the other end out through the skin of the chest with the straight needle, then breaks off the needle.',
      'The wire is connected to an outside pacemaker, if needed.',
      'After a few days, when pacing is no longer needed, the team pulls the wire out gently through the skin.',
    ],
    sizes: [
      { label: 'Type', value: 'Unipolar (one wire per lead) or bipolar (two wires in one lead)' },
      { label: 'Needles', value: 'A small curved needle for the heart and a straight needle for the chest wall; varies by maker' },
      { label: 'Quantity', value: 'How many wires; many cases use two or four' },
    ],
    inSet: [
      { title: 'Devices', items: ['Temporary pacing wires in the planned type, in sealed sterile packs'] },
      { title: 'Paperwork', items: [NOTE, LOT_PACK] },
    ],
    checks: [
      'The type (unipolar or bipolar) matches the request.',
      PACKS,
    ],
    faq: [
      { q: 'What is a temporary pacing wire?',
        a: 'A temporary pacing wire is a thin insulated wire with a needle at each end. The surgeon fixes one end to the surface of the heart and brings the other end out through the chest skin. An outside pacemaker can then control the heart rate.' },
      { q: 'When is a temporary pacing wire used?',
        a: 'It is used at the end of open-heart surgery, such as bypass or valve surgery, in case the heart rate is too slow or irregular in the first days. The treating surgeon decides if wires are used.' },
      { q: 'How is a temporary pacing wire removed?',
        a: 'When pacing is no longer needed, usually after a few days, the team pulls the wire out gently through the skin. The treating team decides when.' },
    ],
    related: ['sternal-wire', 'suture-with-needle', 'oxygenator'],
    tellUs: 'Tell us: unipolar or bipolar, and how many wires.',
    updatedOn: ADDED,
  },

  // ---------------- Orthopaedics: theatre equipment ----------------
  {
    slug: 'pulse-lavage-system',
    name: 'Pulse lavage system',
    alsoCalled: ['pulse lavage', 'pulsed lavage', 'wound irrigation system', 'jet lavage', 'battery lavage gun'],
    department: 'orthopaedics',
    family: 'Theatre equipment',
    short: 'A pulse lavage system is a single-use hand-held gun that sprays saline in fast pulses and sucks the fluid back, to wash bone and wounds during surgery.',
    whyUsed: [
      'In a joint replacement, pulse lavage washes blood, fat and bone bits out of the bone before the cement or implant goes in.',
      'In an open fracture or an infected wound, it washes dirt and loose tissue out of the wound.',
      'The treating surgeon decides when it is used, and how much fluid.',
    ],
    howUsed: [
      'The scrub nurse connects the gun to a bag of saline and to the theatre suction.',
      'The surgeon picks the tip: a fan spray for flat areas, or a long tip for the inside of a bone.',
      'The surgeon presses the trigger. The gun sprays saline in pulses while the suction takes the fluid away.',
      'After the case, the gun is thrown away. Most guns run on batteries in the handle.',
    ],
    sizes: [
      { label: 'Type', value: 'Battery-powered single-use gun, with or without suction' },
      { label: 'Tips', value: 'Fan spray, shower or long canal tip, often with a splash shield; varies by maker' },
      { label: 'Quantity', value: 'How many guns; one per case' },
    ],
    inSet: [
      { title: 'Devices', items: ['Pulse lavage gun with tubing, in a sealed sterile pack', 'Spray tips, in the pack or as separate packs'] },
      { title: 'Paperwork', items: [NOTE, LOT_PACK] },
    ],
    checks: [
      'The tips you need are in the pack, or come as separate packs.',
      PACKS,
      'Saline and suction are ready in theatre. They are not in the pack.',
    ],
    faq: [
      { q: 'What is a pulse lavage system?',
        a: 'A pulse lavage system is a single-use gun that sprays saline in fast pulses, with a suction tube to take the fluid away. It washes bone and wounds during surgery.' },
      { q: 'When is a pulse lavage system used?',
        a: 'It is used in hip and knee replacement, to clean the bone before cementing, and in open fractures and infected wounds, to wash the wound. The treating surgeon decides.' },
      { q: 'Is the pulse lavage gun reusable?',
        a: 'No. The gun and the tubing are single use. They come in a sealed sterile pack. ' + CSSD },
    ],
    related: ['bone-cement', 'total-knee-implant', 'total-hip-implant', 'surgical-tourniquet'],
    tellUs: 'Tell us: the case (joint replacement or wound wash), the tips you need, and how many guns.',
    updatedOn: ADDED,
  },
  {
    slug: 'surgical-tourniquet',
    name: 'Surgical tourniquet',
    alsoCalled: ['pneumatic tourniquet', 'tourniquet cuff', 'tourniquet machine', 'Esmarch bandage', 'OT tourniquet'],
    department: 'orthopaedics',
    family: 'Theatre equipment',
    short: 'A surgical tourniquet is a cuff around the upper arm or thigh that fills with air and stops blood flow to the limb, so the surgeon can operate in a dry field.',
    whyUsed: [
      'A tourniquet stops blood flow to the arm or leg for a set time, so the operation site stays dry and the surgeon can see clearly.',
      'It is used in many limb operations, such as knee replacement, fracture fixation and hand surgery.',
      'The surgeon and the anaesthetist decide the cuff pressure and the time limit.',
    ],
    howUsed: [
      'The team puts soft padding and the cuff around the upper arm or thigh, above the operation site.',
      'An elastic bandage (Esmarch bandage) may be wrapped up the limb first, to push blood out.',
      'The cuff is filled with air from the tourniquet machine to the set pressure. The machine shows the pressure and the time.',
      'At the end, or at the time limit, the team lets the air out and records the total time.',
    ],
    sizes: [
      { label: 'Cuff', value: 'Single or double bladder; length to fit the limb, for example 45 cm to 105 cm; varies by maker' },
      { label: 'Cuff use', value: 'Single-use sterile cuff, or reusable cuff' },
      { label: 'Machine', value: 'Electric tourniquet machine with one or two outlets' },
      { label: 'Bandage', value: 'Esmarch bandage width, for example 10 cm or 15 cm' },
    ],
    inSet: [
      { title: 'Equipment', items: ['Tourniquet machine with air hose, if asked', 'Tourniquet cuffs in the planned lengths'] },
      { title: 'If asked', items: ['Esmarch bandage', 'Cuff padding'] },
      { title: 'Paperwork', items: [NOTE, 'User manual and warranty card for a machine'] },
    ],
    checks: [
      'The cuff length fits the limb: the cuff must overlap all the way round.',
      'The cuff connectors fit your tourniquet machine.',
      'The machine holds the set pressure before the case.',
    ],
    faq: [
      { q: 'What is a surgical tourniquet?',
        a: 'A surgical tourniquet is an air cuff around the upper arm or thigh. A machine fills it to a set pressure, which stops blood flow to the limb for a time, so the operation site stays dry.' },
      { q: 'When is a surgical tourniquet used?',
        a: 'It is used in many arm and leg operations, such as knee replacement, fracture fixation and hand surgery. The surgeon and the anaesthetist decide the pressure and the time limit.' },
      { q: 'How is the cuff size chosen?',
        a: 'Measure round the limb where the cuff goes. The cuff must go fully round and overlap. Tell us the limb (arm or thigh) and the measurement, and we bring the right lengths.' },
      { q: 'Do the cuffs fit every tourniquet machine?',
        a: 'Not always. The connectors differ between machines. Tell us the machine you use, so the cuffs fit.' },
    ],
    related: ['pulse-lavage-system', 'total-knee-implant', 'leg-positioner'],
    tellUs: 'Tell us: arm or thigh, cuff length, single-use or reusable, the machine you use, and how many cuffs.',
    updatedOn: ADDED,
  },

  // ---------------- Gynaecology and obstetrics ----------------
  {
    slug: 'intrauterine-tamponade-balloon',
    name: 'Intrauterine tamponade balloon',
    alsoCalled: ['postpartum haemorrhage balloon', 'PPH balloon', 'uterine balloon', 'uterine tamponade balloon'],
    department: 'gynaecology',
    family: 'Obstetrics',
    short: 'An intrauterine tamponade balloon is a soft balloon that goes into the womb after delivery and is filled with saline, to press on the womb wall and help stop heavy bleeding.',
    whyUsed: [
      'Heavy bleeding after delivery (postpartum haemorrhage) is an emergency. The balloon presses on the inside of the womb to slow the bleeding.',
      'It is used with the other steps the obstetric team takes, such as medicines and uterine massage.',
      'The treating obstetrician decides if a balloon is used, how much it is filled, and how long it stays in.',
    ],
    howUsed: [
      'The obstetrician puts the empty balloon into the womb, through the vagina or through the caesarean wound.',
      'The team fills the balloon with sterile saline through the tube, up to the volume the doctor sets.',
      'The tube drains blood from the womb, so the team can see if bleeding continues.',
      'The balloon usually stays in for some hours. The team then lets the saline out and takes the balloon out.',
    ],
    sizes: [
      { label: 'Fill volume', value: 'Most balloons take up to about 500 ml of saline; varies by maker' },
      { label: 'Type', value: 'Single balloon with a drain channel; some kits have a filling syringe' },
      { label: 'Quantity', value: 'How many to keep in the labour room and theatre' },
    ],
    inSet: [
      { title: 'Devices', items: ['Intrauterine tamponade balloon with tube, in a sealed sterile pack', 'Filling syringe or set, if in the kit'] },
      { title: 'Paperwork', items: [NOTE, LOT_PACK] },
    ],
    checks: [
      PACKS,
      'Keep at least one in the labour room and one in theatre, so it is ready in an emergency.',
    ],
    faq: [
      { q: 'What is an intrauterine tamponade balloon?',
        a: 'It is a soft silicone balloon on a tube. The obstetrician puts it into the womb after delivery and fills it with saline. The full balloon presses on the womb wall to help stop heavy bleeding.' },
      { q: 'When is an intrauterine tamponade balloon used?',
        a: 'It is used for heavy bleeding after delivery (postpartum haemorrhage), after a normal delivery or a caesarean. The treating obstetrician decides, together with the other emergency steps.' },
      { q: 'How many balloons should a hospital keep?',
        a: 'Bleeding after delivery cannot be planned. Keep at least one sealed balloon in the labour room and one in the obstetric theatre. Check the expiry dates each month.' },
    ],
    related: ['uterine-manipulator', 'urinary-catheter', 'intrauterine-contraceptive-device'],
    tellUs: 'Tell us: how many balloons, and where they will be kept (labour room, theatre).',
    updatedOn: ADDED,
  },
  {
    slug: 'intrauterine-contraceptive-device',
    name: 'Intrauterine contraceptive device',
    alsoCalled: ['IUD', 'IUCD', 'copper T', 'Cu-T 380A', 'copper IUD', 'hormonal IUS', 'intrauterine system'],
    department: 'gynaecology',
    family: 'Contraception',
    short: 'An intrauterine contraceptive device (IUD) is a small T-shaped device that a doctor puts in the womb to prevent pregnancy for some years.',
    whyUsed: [
      'An IUD prevents pregnancy for a long time. A woman can ask to have it removed at any time.',
      'A copper IUD has copper wire on the stem. A hormonal intrauterine system (IUS) slowly releases a hormone (levonorgestrel).',
      'It is often put in after a period, after an abortion, or soon after delivery. The treating doctor decides the type and the time.',
    ],
    howUsed: [
      'A trained doctor or nurse puts the IUD in the womb with the inserter tube in its pack.',
      'The threads stay in the vagina, so the IUD can be checked and later removed.',
      'The team records the type, the lot number and the date in the patient file.',
    ],
    sizes: [
      { label: 'Type', value: 'Copper IUD (for example Cu-T 380A or Cu 375) or hormonal IUS' },
      { label: 'Use time', value: 'Years of use on the label; varies by type' },
      { label: 'Inserter', value: 'Standard or post-delivery inserter, if the doctor asks' },
      { label: 'Quantity', value: 'How many devices' },
    ],
    inSet: [
      { title: 'Devices', items: ['IUDs in the planned type, each with its inserter in a sealed sterile pack'] },
      { title: 'Paperwork', items: [NOTE, LOT_PACK, 'Patient card, if the maker gives one'] },
    ],
    checks: [
      'The type (copper or hormonal) matches the request.',
      PACKS,
      'Store the hormonal type as the label says.',
    ],
    faq: [
      { q: 'What is an intrauterine contraceptive device?',
        a: 'It is a small T-shaped plastic device that a doctor puts in the womb to prevent pregnancy. A copper IUD has copper on it. A hormonal IUS releases a small amount of hormone.' },
      { q: 'When is an intrauterine contraceptive device used?',
        a: 'It is used for long-term birth control. It can be put in after a period, after an abortion, or after delivery, as the treating doctor decides. It can be removed at any time.' },
      { q: 'What is the difference between a copper IUD and a hormonal IUS?',
        a: 'A copper IUD has no hormone; the copper stops pregnancy. A hormonal IUS releases levonorgestrel into the womb. The use time differs by type. The treating doctor helps the woman choose.' },
    ],
    related: ['intrauterine-tamponade-balloon', 'uterine-manipulator'],
    tellUs: 'Tell us: copper or hormonal type, the inserter if needed, and how many.',
    updatedOn: ADDED,
  },

  // ---------------- Critical care ----------------
  {
    slug: 'resuscitation-bag',
    name: 'Resuscitation bag',
    alsoCalled: ['Ambu bag', 'bag valve mask', 'BVM', 'manual resuscitator', 'self-inflating bag'],
    department: 'critical-care',
    family: 'Airway management',
    short: 'A resuscitation bag is a hand-squeezed bag with a valve and a face mask, used to push air or oxygen into the lungs of a patient who is not breathing well.',
    whyUsed: [
      'A resuscitation bag gives breaths by hand in an emergency, such as a cardiac arrest, and during transfers.',
      'It is also used in theatre and the ICU before a tube goes in, or when a ventilator stops.',
      'Every crash cart, ward, ICU, theatre, labour room and ambulance keeps one in each size.',
    ],
    howUsed: [
      'The user seals the mask on the face, or connects the bag to a breathing tube.',
      'The user squeezes the bag to give a breath, then lets it fill again by itself.',
      'Oxygen tubing and a reservoir bag connect to the back of the bag, for a high oxygen level.',
      'A single-use bag is thrown away after one patient. A reusable silicone bag goes to the CSSD.',
    ],
    sizes: [
      { label: 'Size', value: 'Adult, child or infant; bag volume for example about 1,500 ml, 500 ml and 250 ml; varies by maker' },
      { label: 'Use', value: 'Single-use (PVC) or reusable (silicone)' },
      { label: 'Extras', value: 'Mask size, oxygen reservoir and tubing, pressure valve or PEEP valve' },
      { label: 'Quantity', value: 'How many of each size' },
    ],
    inSet: [
      { title: 'Devices', items: ['Bag with valve, face mask, oxygen reservoir and oxygen tubing'] },
      { title: 'If asked', items: ['Extra masks in other sizes', 'PEEP valve'] },
      { title: 'Paperwork', items: [NOTE, LOT_PACK] },
    ],
    checks: [
      'The size (adult, child, infant) matches the request.',
      'The bag fills again by itself after a squeeze, and the valve works.',
      'The mask fits the bag, and the oxygen tubing fits your oxygen outlet.',
    ],
    faq: [
      { q: 'What is a resuscitation bag?',
        a: 'A resuscitation bag is a self-inflating bag with a one-way valve and a face mask. Squeezing the bag pushes air or oxygen into the lungs. It is also called an Ambu bag or a bag valve mask.' },
      { q: 'When is a resuscitation bag used?',
        a: 'It is used when a patient is not breathing, or not breathing well: in a cardiac arrest, before a breathing tube goes in, and during transfers. Trained staff use it.' },
      { q: 'How is the size chosen?',
        a: 'By the patient: adult, child or infant. The bag volume and the mask size change with each size. Keep each size on the crash cart.' },
      { q: 'Single-use or reusable?',
        a: 'A single-use bag is used for one patient and thrown away. A reusable silicone bag is cleaned and sterilised by the CSSD after each patient. Your infection control policy decides.' },
    ],
    related: ['oxygen-and-anaesthesia-mask', 'oropharyngeal-airway', 'endotracheal-tube', 'breathing-filter'],
    tellUs: 'Tell us: adult, child or infant, single-use or reusable, and how many of each.',
    updatedOn: ADDED,
  },

  // ---------------- Sleep and respiratory ----------------
  {
    slug: 'sleep-test-device',
    name: 'Sleep test device',
    alsoCalled: ['home sleep test device', 'level 3 sleep study device', 'portable sleep monitor', 'polygraphy device', 'sleep study machine'],
    department: 'sleep-respiratory',
    family: 'Sleep devices',
    short: 'A sleep test device is a small recorder the patient wears for one night, at home or in the ward. It records breathing, oxygen level and pulse, so a doctor can check for sleep apnoea.',
    whyUsed: [
      'A sleep test shows if a patient stops breathing again and again during sleep (sleep apnoea), and how often.',
      'A home test (often called a level 3 test) is easier than a full night in a sleep lab for many patients.',
      'The treating doctor decides who needs a test, and reads the report.',
    ],
    howUsed: [
      'A staff member fits the recorder in the evening: a nasal tube for airflow, a belt for chest movement and a finger probe for oxygen and pulse.',
      'The patient sleeps as normal. The device records all night.',
      'Next day the data goes to the computer. A trained person scores it and the doctor reads the report.',
    ],
    sizes: [
      { label: 'Channels', value: 'Airflow, breathing effort, oxygen level, pulse and body position; varies by maker' },
      { label: 'Single-use parts', value: 'Nasal airflow tubes, per test' },
      { label: 'Quantity', value: 'Number of devices, or number of tests if you ask for tests on rent' },
    ],
    inSet: [
      { title: 'Machine', items: ['Recorder with belt, finger probe and cables', 'Software to read the data'] },
      { title: 'Single-use parts', items: ['Nasal airflow tubes'] },
      { title: 'Paperwork', items: ['Delivery note, with the serial number of the device', 'User manual and warranty card'] },
    ],
    checks: [
      'The recorder charges and turns on.',
      'The finger probe, belt and cables are in the box.',
      'The software opens on your computer.',
    ],
    faq: [
      { q: 'What is a sleep test device?',
        a: 'It is a small recorder that a patient wears for one night. It records airflow, breathing effort, oxygen level and pulse. A doctor reads the report to check for sleep apnoea.' },
      { q: 'When is a sleep test device used?',
        a: 'It is used when a doctor thinks a patient has sleep apnoea, for example with loud snoring, pauses in breathing or daytime sleepiness. It is also used to check treatment. The treating doctor decides.' },
      { q: 'Can a sleep test be done at home?',
        a: 'Yes. The home test is made for this. Staff fit the device in the evening, the patient sleeps at home, and the device comes back the next morning.' },
      { q: 'Do you give sleep tests on rent?',
        a: 'Ask us on WhatsApp. Tell us the patient\'s area in Telangana and the date you need the test.' },
    ],
    related: ['cpap-machine', 'bilevel-machine', 'cpap-mask'],
    tellUs: 'Tell us: buy or rent, how many devices or tests, and the area in Telangana.',
    updatedOn: ADDED,
  },

  // ---------------- OT and infection control ----------------
  {
    slug: 'surgical-glove',
    name: 'Surgical glove',
    alsoCalled: ['sterile gloves', 'surgeon gloves', 'latex gloves', 'nitrile gloves', 'latex-free gloves', 'orthopaedic gloves'],
    department: 'ot-infection-control',
    family: 'Theatre wear',
    short: 'A surgical glove is a sterile, single-use glove that the surgical team wears during an operation, as a barrier between their hands and the patient.',
    whyUsed: [
      'Sterile gloves keep germs on the hands away from the wound, and keep blood and fluids off the hands.',
      'Some surgeons wear two pairs (double gloving), or thicker gloves for bone work.',
      'Latex-free gloves are used when the patient or the staff member has a latex allergy.',
    ],
    howUsed: [
      'After the hand scrub and the gown, the team member puts on the sterile gloves without touching the outside.',
      'Gloves are changed if they tear or are dirty, and between cases.',
      'Used gloves go in the theatre waste.',
    ],
    sizes: [
      { label: 'Size', value: 'Hand size 5.5 to 9, in half sizes' },
      { label: 'Material', value: 'Latex, or latex-free (nitrile or synthetic)' },
      { label: 'Type', value: 'Powder-free; standard, thick (orthopaedic) or under-glove for double gloving' },
      { label: 'Quantity', value: 'Pairs per size' },
    ],
    inSet: [
      { title: 'Devices', items: ['Sterile gloves, one pair per sealed pack, in boxes by size'] },
      { title: 'Paperwork', items: [NOTE, LOT_PACK] },
    ],
    checks: [
      'The sizes and the material (latex or latex-free) match the request.',
      PACKS,
    ],
    faq: [
      { q: 'What is a surgical glove?',
        a: 'A surgical glove is a sterile glove for one use in theatre. It comes as one pair in a sealed pack, by hand size. It is made of latex, or of a latex-free material such as nitrile.' },
      { q: 'When is a surgical glove used?',
        a: 'Sterile surgical gloves are used for every operation and for other sterile procedures, such as a central line. Exam gloves, which are not sterile, are for care that is not sterile.' },
      { q: 'How are the glove sizes chosen?',
        a: 'Each person knows their glove size, from 5.5 to 9. Tell us how many pairs of each size your theatre uses in a month, and if any are latex-free.' },
    ],
    related: ['surgical-gown', 'surgical-cap', 'surgical-mask', 'surgical-hand-scrub'],
    tellUs: 'Tell us: the sizes, latex or latex-free, standard or thick, and how many pairs of each size.',
    updatedOn: ADDED,
  },

  // ---------------- Endo surgery: instruments ----------------
  {
    slug: 'needle-holder',
    name: 'Needle holder',
    alsoCalled: ['needle driver', 'Mayo-Hegar needle holder', 'TC needle holder'],
    department: 'endo-surgery',
    family: 'Surgical instruments',
    short: 'A needle holder is a steel instrument with short, strong jaws and a lock, that holds the suture needle while the surgeon stitches.',
    whyUsed: [
      'The jaws grip the curved suture needle firmly, so the surgeon can push it through tissue and pull it out.',
      'Jaws with a hard insert (tungsten carbide, often with gold handles) grip fine needles better and last longer.',
      'The length depends on how deep the surgeon works: short for skin, long for deep cavities.',
    ],
    howUsed: [
      'The scrub nurse loads the needle in the tip of the jaws and closes the lock.',
      'The surgeon stitches, then opens the lock to release and reload the needle.',
      'After the case the instrument goes to the CSSD for cleaning and sterilising.',
    ],
    sizes: [
      { label: 'Length', value: 'In cm, for example 12 cm to 25 cm' },
      { label: 'Jaw', value: 'Plain steel, or tungsten carbide insert; fine or heavy jaw for the needle size' },
      { label: 'Quantity', value: 'How many of each length' },
    ],
    inSet: [
      { title: 'Instruments', items: ['Needle holders in the planned lengths and jaw types'] },
      { title: 'Paperwork', items: [NOTE] },
    ],
    checks: [
      'The length and the jaw type match the request.',
      'The lock closes and opens smoothly, and the jaws meet fully.',
      'Instruments come non-sterile. ' + CSSD,
    ],
    faq: [
      { q: 'What is a needle holder?',
        a: 'A needle holder is a reusable steel instrument that grips the suture needle. It has short, strong jaws and a lock (ratchet) in the handles, so the needle does not slip.' },
      { q: 'When is a needle holder used?',
        a: 'It is used every time a surgeon stitches with a curved needle, in every type of surgery. Each instrument set has one or more needle holders.' },
      { q: 'How is the needle holder size chosen?',
        a: 'By the depth of the work and the needle size. A short needle holder with fine jaws suits skin and small needles. A long one with heavy jaws suits deep work and large needles.' },
    ],
    related: ['suture-with-needle', 'surgical-needle', 'artery-forceps'],
    tellUs: 'Tell us: the lengths, plain or tungsten carbide jaws, and how many.',
    updatedOn: ADDED,
  },
  {
    slug: 'artery-forceps',
    name: 'Artery forceps',
    alsoCalled: ['clamp', 'mosquito forceps', 'Kelly forceps', 'haemostatic forceps', 'haemostat'],
    department: 'endo-surgery',
    family: 'Surgical instruments',
    short: 'Artery forceps are steel clamps with a lock in the handles. They close off a small blood vessel, or hold tissue, during an operation.',
    whyUsed: [
      'Artery forceps clamp a bleeding vessel until the surgeon ties it or seals it.',
      'They also hold tissue, swabs and suture ends.',
      'They come straight or curved, with fine (mosquito) or larger jaws.',
    ],
    howUsed: [
      'The surgeon puts the jaws across the vessel and closes the lock.',
      'The forceps stay on until the vessel is tied or sealed, then the surgeon opens the lock.',
      'After the case they go to the CSSD for cleaning and sterilising.',
    ],
    sizes: [
      { label: 'Length', value: 'In cm, for example 12 cm to 20 cm' },
      { label: 'Shape', value: 'Straight or curved' },
      { label: 'Jaw', value: 'Fine (mosquito) or standard; with or without teeth at the tip' },
      { label: 'Quantity', value: 'How many of each type' },
    ],
    inSet: [
      { title: 'Instruments', items: ['Artery forceps in the planned lengths and shapes'] },
      { title: 'Paperwork', items: [NOTE] },
    ],
    checks: [
      'The length, shape and jaw type match the request.',
      'The lock closes in each step and opens smoothly, and the jaws meet fully.',
      'Instruments come non-sterile. ' + CSSD,
    ],
    faq: [
      { q: 'What are artery forceps?',
        a: 'Artery forceps are reusable steel clamps with a lock (ratchet) in the handles. They clamp small blood vessels and hold tissue during an operation. They are also called haemostats.' },
      { q: 'When are artery forceps used?',
        a: 'In almost every open operation, to control bleeding from small vessels and to hold tissue or swabs. A general instrument set has several in different sizes.' },
      { q: 'How is the size chosen?',
        a: 'By the work: fine mosquito forceps for small vessels and children, longer and larger forceps for deep work. Tell us the lengths and how many your sets use.' },
    ],
    related: ['needle-holder', 'ligating-clip', 'suture-with-needle'],
    tellUs: 'Tell us: the lengths, straight or curved, fine or standard jaw, and how many.',
    updatedOn: ADDED,
  },
];
