/**
 * SHARED — the outer, informational section. Written once for every market.
 *
 * High-stakes content policy (docs/CONTENT-VERIFICATION.md, B2): customs and
 * biosecurity material describes the framework and names the responsible
 * authority — the New Zealand Customs Service and the Ministry for Primary
 * Industries. It does not state allowances, thresholds, fees or qualifying
 * periods as fact, because those change and getting them wrong costs a reader
 * real money. Both high-stakes pages carry a visible review date, enforced by
 * audit.mjs.
 */

import { R } from '../routes.js';
import { MARKET_ORDER, MARKETS } from '../markets.js';

const c = (...items) => [{ href: R.global, label: 'Home' }, ...items];
const GUIDES = { href: R.guides, label: 'Guides' };
const gc = (item) => c(GUIDES, item);
const PUB = '2026-09-28';
const REVIEWED = '2026-12-23'; // checked against the primary sources listed on each page

const HOUSEHOLD_SRC = {
  name: 'NZ Customs — Household effects',
  url: 'https://www.customs.govt.nz/travel-to-and-from-new-zealand/move-to-new-zealand-permanently/household-effects'
};
const CUSTOMS_SRC = { name: 'New Zealand Customs Service', url: 'https://www.customs.govt.nz/' };
const MPI_SRC = { name: 'Ministry for Primary Industries — Biosecurity New Zealand', url: 'https://www.mpi.govt.nz/' };

export const guidesHub = {
  path: R.guides,
  template: 'hub',
  title: 'Guides to Moving to New Zealand | Customs, Biosecurity, Timing',
  h1: 'Guides to moving to New Zealand',
  lede:
    'Five guides to the parts of a move to New Zealand that catch people out, whichever country they are leaving: customs, biosecurity, sea against air, the planning timeline, and how to compare quotes.',
  description:
    'Practical guides to moving to New Zealand: NZ customs rules for personal effects, MPI biosecurity, sea against air freight, a checklist and comparing quotes.',
  published: PUB,
  updated: PUB,
  crumbs: c(GUIDES),
  blocks: [
    {
      type: 'answer',
      paragraphs: [
        'If you read only one of these before you book, read the [biosecurity guide](/guides/new-zealand-biosecurity-what-you-cannot-bring/). New Zealand\'s border rules on soil, plants, wood and animal products are stricter than almost anywhere, and they decide what is worth packing at all.',
        'Then read the [customs guide](/guides/new-zealand-customs-personal-effects/), because whether your goods come in free of duty and GST depends on your status and on how long you have owned them — questions to settle before the packers arrive.'
      ]
    },
    {
      type: 'cards',
      heading: 'The guides',
      cols: 2,
      items: [
        { href: R.biosecurity, eyebrow: 'Read this first', title: 'Biosecurity: what you cannot bring', body: 'What MPI looks for in household goods, what needs cleaning, what to leave behind, and what inspection costs.', cta: 'Biosecurity rules' },
        { href: R.customs, eyebrow: 'Before you pack', title: 'NZ customs rules for personal effects', body: 'Who qualifies for the concession, what NZ Customs will ask to see, and the items that need a permit.', cta: 'Customs rules' },
        { href: R.seaVsAir, eyebrow: 'Decision', title: 'Sea against air freight', body: 'Cost, time and what each suits — and the split shipment most families choose.', cta: 'Compare' },
        { href: R.checklist, eyebrow: 'Planning', title: 'Moving to New Zealand checklist', body: 'What to do at six months, three months, one month and the week you go.', cta: 'The checklist' },
        { href: R.compareQuotes, eyebrow: 'Choosing a mover', title: 'How to compare removal quotes', body: 'The charges most often left out of an international quote, and how to line two quotes up fairly.', cta: 'Compare quotes' }
      ]
    },
    { type: 'h2', text: 'Guides for the country you are leaving' },
    {
      type: 'p',
      text: 'Shipping times depend on the origin, so each country has its own: '
        + MARKET_ORDER.map((k) => `[${MARKETS[k].short}](${R[k].times})`).join(', ')
        + '. Each explains where the weeks go on that particular route.'
    },
    { type: 'h2', text: 'What these guides do not cover' },
    {
      type: 'p',
      text: 'We write about moving belongings to New Zealand. We do not give immigration, tax or legal advice. Visa categories, residence applications and tax residence are matters for Immigration New Zealand, Inland Revenue and a qualified adviser — not for a moving company\'s website. Where those topics touch a shipment, and the customs concession very much does, we explain the connection and point you at the authority responsible.'
    }
  ],
  next: [
    { href: R.calculator, label: 'Work out your shipment volume', why: 'The number every quote is built from.' },
    { href: R.destinations, label: 'Where in New Zealand we deliver', why: 'Arrival ports and delivery by city.' },
    { href: R.global, label: 'Choose the country you are moving from', why: 'Costs and quotes for your route.' }
  ]
};

export const customs = {
  path: R.customs,
  template: 'guide',
  title: 'NZ Customs Rules for Personal Effects and Household Goods',
  h1: 'New Zealand customs rules for personal effects',
  lede:
    'Who can bring household goods in free of duty and GST, the 21-month rule that catches returning New Zealanders, and what happens if you do not qualify.',
  description:
    'NZ Customs rules for household goods: who qualifies duty and GST free, the 21-month rule, visa timing, documents, cars, and what you pay if you do not qualify.',
  published: PUB,
  updated: REVIEWED,
  crumbs: gc({ href: R.customs, label: 'NZ customs rules' }),
  sections: [
    'Do you qualify?',
    'Your visa has to come first',
    'What the concession does not cover',
    'If you do not qualify',
    'The documents to have ready',
    'Bringing a car or motorbike',
    'Items that need a permit or are restricted',
    'Sources and how we checked this'
  ],
  blocks: [
    {
      type: 'answer',
      paragraphs: [
        'You can usually bring used household goods into New Zealand free of duty and GST if three things are true: you hold the right to live here, you have lived outside New Zealand for **the whole of the 21 months before you arrive**, and you owned and used the goods before you left. The **New Zealand Customs Service** calls this the household effects concession.',
        'It covers people moving for the first time and New Zealanders coming home. It does not cover new items, and vehicles have stricter rules of their own.'
      ]
    },
    { type: 'h2', text: 'Do you qualify?' },
    {
      type: 'table',
      stack: true,
      caption: 'The household effects concession, as published by NZ Customs. All of these must be met.',
      head: ['Test', 'What Customs requires', 'Where people get caught'],
      rows: [
        ['Right to live in NZ', 'One of: a New Zealand or Australian passport; a residence visa; a work visa issued for at least 12 months; a visitor visa issued for at least 3 years', 'Student visas do not qualify, though you can bring what you need for your studies, such as a desk, books and a computer'],
        ['Time away', 'You lived outside New Zealand for the whole 21 months before arriving. Brief holidays and business trips back are allowed', 'Coming home at 20 months. Customs can make an exception for illness, injury or a death in the family, but not for a relationship ending or losing a job'],
        ['Owned and used', 'You personally owned and used the goods before you left', 'Furniture bought for the move and still in its box'],
        ['For you', 'The goods are for your own use, not for sale, as a gift or for someone else', 'Carrying items for friends or family']
      ]
    },
    { type: 'h2', text: 'Your visa has to come first' },
    {
      type: 'p',
      text: 'The concession applies only if you hold your residence document **on the date the goods are imported**. If your container lands while your visa is still being decided, you may not qualify. On a long sailing that is easy to get wrong, so do not ship until the visa is granted, or you are confident it will be well before the ship arrives.'
    },
    {
      type: 'p',
      text: 'Your goods do not have to arrive after you. They can come up to six months before you do, but the concession then needs a Customs officer\'s consent, so ask Customs before shipping. At the other end, goods that arrive more than five years after you also need consent.'
    },
    { type: 'h2', text: 'What the concession does not cover' },
    {
      type: 'ul',
      items: [
        '**New or unused items.** Declare them; duty and GST apply. Keep the receipts.',
        '**Cars, motorbikes, scooters and boats.** They have a separate concession, below.',
        '**Commercial goods.** Tools of your trade are fine; stock is not.',
        '**The Goods Levy.** Every unaccompanied air or sea consignment pays one, even when the goods themselves are free of duty and GST.'
      ]
    },
    {
      type: 'p',
      text: 'Some things people assume are excluded are not. Customs lists washing machines and fridges, garden and power tools, trailers and non-motorised caravans, musical instruments and professional tools as household effects. A wine collection can qualify if you can show it was bought over an extended period for your own drinking. MPI may still want to inspect any of them.'
    },
    { type: 'h2', text: 'If you do not qualify' },
    {
      type: 'p',
      text: 'Duty and GST are charged on the depreciated value, not on what you paid. Customs publishes the rates, which depend on how long you had owned and used each item:'
    },
    {
      type: 'table',
      caption: 'NZ Customs depreciation for household effects. New goods get no deduction.',
      head: ['Owned and used overseas for', 'Deducted from the value'],
      rows: [['Up to 3 months', '10%'], ['3 to 6 months', '20%'], ['6 to 12 months', '33%'], ['12 to 21 months', '50%']]
    },
    {
      type: 'p',
      text: 'So proof of when you bought things is worth money. If you are likely to miss the 21-month test, find receipts for your expensive items before you pack.'
    },
    { type: 'h2', text: 'The documents to have ready' },
    {
      type: 'ul',
      items: [
        '[Form NZCS 218](https://www.customs.govt.nz/globalassets/documents/nzcs-forms/nzcs-218-bring-personal-household-items-new-zealand.pdf), completed by the person who owns the goods. It covers other adults in the family too.',
        'The photo page of the passport of every adult on the form.',
        'Your visa, unless you hold a New Zealand or Australian passport.',
        'A packing list of everything in the shipment.',
        'The bill of lading (sea) or air waybill (air), and the arrival notice.',
        'Receipts for anything new, and any permits.',
        'MPI\'s supplementary biosecurity declaration.'
      ]
    },
    {
      type: 'p',
      text: 'Customs will not start a clearance until it has all of them. You can use the shipping company, a customs broker of your choice, or do it yourself. The form also asks which countries you lived in or visited in the two months before arriving, so note them down while you remember.'
    },
    { type: 'h2', text: 'Bringing a car or motorbike' },
    {
      type: 'p',
      text: 'A vehicle can come in under its own concession if you meet the visa and 21-month tests **and** personally owned and used it overseas for at least one year before you left or handed it over for shipping, whichever came first. You also sign an undertaking: sell it within two years and you must immediately pay the charges you were let off.'
    },
    {
      type: 'p',
      text: 'Passing Customs does not make a car legal to drive. It also has to be clean enough for MPI and meet NZ Transport Agency Waka Kotahi standards. Left-hand-drive cars under 20 years old are the big trap: they generally cannot be registered without a Category A permit, which is limited to 500 a year and mostly to rare or collectable models. Check [NZTA\'s import guide](https://www.nzta.govt.nz/vehicles/importing-a-vehicle) before you pay to ship one.'
    },
    { type: 'h2', text: 'Items that need a permit or are restricted' },
    {
      type: 'ul',
      items: [
        '**Firearms** need a permit before they are imported.',
        '**Some weapons**, such as flick knives and knuckledusters, are restricted or prohibited.',
        '**Medicines**: carry your own prescriptions with you rather than in the shipment.',
        '**Protected species**: ivory, tortoiseshell, some corals, furs and timbers need CITES permits.',
        '**Objectionable material** is prohibited.'
      ]
    },
    {
      type: 'sources',
      intro: 'We read the Customs rules at source on the review date above. They can change, and Customs decides each case, so confirm yours before you ship.',
      items: [
        { ...HOUSEHOLD_SRC, supports: 'who qualifies, what is covered, depreciation rates, the Goods Levy and the documents.' },
        { name: 'NZ Customs Tariff, Part II, Concession 80 (effective 20 October 2026)', url: 'https://www.customs.govt.nz/media/y0ah02lh/part-ii-concessions-effective-20-october-2026.pdf', supports: 'the legal wording: holding your visa on the import date, the six-month and five-year limits, compassionate grounds, and the vehicle undertaking.' },
        { name: 'NZ Customs — Importing personal vehicles', url: 'https://www.customs.govt.nz/travel-to-and-from-new-zealand/move-to-new-zealand-permanently/vehicles-vessels-and-aircraft', supports: 'the one-year ownership rule.' },
        { name: 'NZTA — Category A left-hand drive permits', url: 'https://www.nzta.govt.nz/vehicles/importing-a-vehicle/2-complying-with-vehicle-standards-and-providing-evidence/importing-a-left-hand-drive-vehicle/category-a-special-interest-left-hand-drive-vehicles', supports: 'left-hand-drive restrictions.' }
      ]
    }
  ],
  faqs: [
    { q: 'I have been away for 18 months. Can I bring my things back tax-free?', a: 'Not under the household effects concession, which needs the whole 21 months. Customs can make an exception on compassionate grounds, such as illness or a death in the family. Otherwise duty and GST apply to the depreciated value.' },
    { q: 'Can my shipment arrive in New Zealand before I do?', a: 'Yes, up to six months before, but a Customs officer has to agree to apply the concession, and you must already hold your visa when the goods land. Ask Customs first, and allow for storage.' },
    { q: 'Does a working holiday visa count?', a: 'Customs accepts a current work visa issued for at least 12 months. Check with Customs that your visa type counts before you rely on it.' }
  ],
  next: [
    { href: R.biosecurity, label: 'Biosecurity: what you cannot bring', why: 'The other half of New Zealand border clearance.' },
    { href: R.checklist, label: 'Moving to New Zealand checklist', why: 'When to sort out documents in the run-up to the move.' },
    { href: R.global, label: 'Removals to New Zealand from your country', why: 'Costs and timings for your route.' }
  ]
};

export const biosecurity = {
  path: R.biosecurity,
  template: 'guide',
  title: 'NZ Biosecurity: What You Cannot Bring in a Household Move',
  h1: 'New Zealand biosecurity: what you cannot bring',
  lede:
    'New Zealand checks household goods for soil, seeds, insects, untreated wood and animal products. Here is what MPI looks for, what to clean, what to leave behind — and what happens if something is found.',
  description:
    'MPI biosecurity rules for household goods shipped to New Zealand: outdoor items, wood and wicker, food, animal products, cleaning, inspection and treatment.',
  published: PUB,
  updated: REVIEWED,
  crumbs: gc({ href: R.biosecurity, label: 'Biosecurity' }),
  sections: [
    'Why New Zealand is this strict',
    'The items MPI looks at hardest',
    'Leave these behind',
    'How to clean for biosecurity',
    'What happens at inspection',
    'Shipping a vehicle between September and April',
    'Sources and how we checked this'
  ],
  blocks: [
    {
      type: 'answer',
      paragraphs: [
        'Biosecurity clearance for household goods is the job of the **Ministry for Primary Industries** (MPI), through Biosecurity New Zealand. MPI says **inspection of sea containers is mandatory**; most other shipments are cleared on their paperwork alone. Inspection happens at an approved facility, and you pay for it.',
        'So the question is not whether anyone will look, but how many of your things they will need to look at. MPI charges by the number of items it inspects, which means fewer outdoor, wooden and animal-related items is a smaller bill as well as a faster clearance.'
      ]
    },
    { type: 'h2', text: 'Why New Zealand is this strict' },
    {
      type: 'p',
      text: 'New Zealand\'s economy depends on agriculture, forestry and horticulture, and its native plants and birds evolved without most of the world\'s pests. A single fruit fly, a snail on a garden chair or a fungus in the soil on a spade can do lasting damage. That is why the rules apply to your belongings with the same seriousness as commercial cargo.'
    },
    { type: 'h2', text: 'The items MPI looks at hardest' },
    {
      type: 'table',
      caption: 'Common household items with a biosecurity risk, and what to do about each.',
      head: ['Item', 'Why it is a risk', 'What to do'],
      rows: [
        ['Garden tools, lawnmowers, wheelbarrows', 'Soil, seeds, plant matter', 'Scrub to bare metal; drain fuel and oil from mowers; or sell before you go'],
        ['Outdoor furniture, barbecues, trampolines', 'Insects, egg masses, snails, spiders', 'Wash, dry and check the undersides and joints'],
        ['Bikes, golf clubs, fishing and camping gear', 'Soil in treads and bags, water in tents', 'Clean tyres and cleats; dry tents fully; empty and wash bags'],
        ['Footwear, especially boots', 'Soil in the tread', 'Scrub the soles; pack separately and list them'],
        ['Wooden items with bark, carvings, untreated timber', 'Wood-boring insects', 'Check for holes and dust; declare them'],
        ['Wicker, cane, rattan, bamboo, straw', 'Insects and fungi', 'Inspect carefully; some items are treated on arrival'],
        ['Vacuum cleaners', 'Soil and seeds in the bag', 'Empty and clean them'],
        ['Used animal equipment — saddles, kennels, cages, aquariums', 'Animal disease, soil', 'Clean thoroughly; declare them'],
        ['Vehicles, trailers and boats', 'Soil underneath, insects inside', 'Professionally clean the underbody, wheel arches and interior']
      ]
    },
    { type: 'h2', text: 'Leave these behind' },
    {
      type: 'ul',
      items: [
        '**Food of any kind**, including spices, tea and anything opened. It is not worth the inspection.',
        '**Plants, cuttings, bulbs and seeds**, including seed packets and potpourri.',
        '**Soil and sand**, including in plant pots and ornaments.',
        '**Honey and used beekeeping equipment.**',
        '**Raw animal products** — untreated skins, feathers, bones, shells.',
        '**Firewood and pine cones.**'
      ]
    },
    { type: 'h2', text: 'How to clean for biosecurity' },
    {
      type: 'p',
      text: 'MPI\'s standard is that personal effects must be cleaned, dry and free of pests and contamination. It describes cleaning as shaking, wiping, washing, vacuuming or scraping the whole item, paying attention to corners and folds. In practice that means no visible soil, plant matter or insects anywhere — including inside wheel rims, under mower decks, in the tread of boots and in the seams of tents. Clean items before the packers arrive, let them dry completely (damp items grow mould on a long sea voyage), and ask the crew to pack outdoor items together so they can be presented easily if MPI asks to see them.'
    },
    {
      type: 'p',
      text: 'Wooden packing crates must meet the international ISPM 15 standard — heat-treated or fumigated and marked. Any competent mover builds crates this way; it is worth checking if you are crating something yourself.'
    },
    { type: 'h2', text: 'What happens at inspection' },
    {
      type: 'steps',
      items: [
        { title: 'You declare', body: 'A detailed inventory goes with the shipment, with Customs form NZCS 218. List restricted items plainly: "2 pairs hiking boots, cleaned", not "misc. garage".' },
        { title: 'You add the supplementary declaration', body: 'It is optional, and worth doing. MPI says it can mean lower clearance costs and a faster release, because it answers the questions an officer would otherwise have to open boxes to settle.' },
        { title: 'Items are inspected at an approved facility', body: 'Charges rise with the number of items inspected. You also pay if an inspector has to travel, or wait because the goods are not ready.' },
        { title: 'Anything that fails is dealt with', body: 'It may be treated, sent back or destroyed, and some items cannot be treated at all. Treatment, storage and disposal are charged to you.' }
      ]
    },
    {
      type: 'p',
      text: 'Ask any mover three things in writing: is the MPI inspection fee in the price, who pays if an item needs treatment, and will they help you complete the supplementary declaration? See [current MPI fees](https://www.mpi.govt.nz/bring-send-to-nz/clearance-of-personal-goods-and-mail-to-nz/fees-and-charges-for-clearance-of-goods).'
    },
    { type: 'h2', text: 'Shipping a vehicle between September and April' },
    {
      type: 'p',
      text: 'From **1 September to 30 April**, MPI applies extra rules to vehicles, machinery and parts from countries with the brown marmorated stink bug. They include the USA and much of Europe. Treatment may be needed before shipping, which adds cost and time. If you can choose, ship a vehicle outside that window, and check [MPI\'s current country list](https://www.mpi.govt.nz/import/vehicles-machinery-parts/brown-marmorated-stink-bug-requirements-for-importers) before booking.'
    },
    {
      type: 'sources',
      intro: 'These points come from MPI\'s published guidance. Rules and fees change, so confirm the current ones with MPI before you ship.',
      items: [
        { name: 'MPI — Household goods and personal effects', url: 'https://www.mpi.govt.nz/bring-send-to-nz/clearance-of-personal-goods-and-mail-to-nz/household-goods-and-personal-effects-importing-to-nz', supports: 'mandatory container inspection, the inventory and the declarations.' },
        { name: 'MPI — Fees and charges for clearance', url: 'https://www.mpi.govt.nz/bring-send-to-nz/clearance-of-personal-goods-and-mail-to-nz/fees-and-charges-for-clearance-of-goods', supports: 'charging by number of items inspected.' },
        { name: 'MPI — Import Health Standard for personal effects', url: 'https://www.mpi.govt.nz/dmsdocument/49096-Personal-Consignments-of-Products-for-Human-Consumption-and-Personal-Effects-2021-Import-Health-standard', supports: 'what counts as clean.' },
        { name: 'MPI — Brown marmorated stink bug requirements', url: 'https://www.mpi.govt.nz/import/vehicles-machinery-parts/brown-marmorated-stink-bug-requirements-for-importers', supports: 'the season and the goods it covers.' }
      ]
    }
  ],
  faqs: [
    { q: 'Can I bring my garden tools to New Zealand?', a: 'Yes, if they are completely clean — no soil, seeds or plant material. Many people decide cleaning a shed full of tools is not worth it and buy new ones on arrival.' },
    { q: 'Who pays if MPI inspects my shipment?', a: 'You do. MPI charges by the number of items inspected, and may bill you directly or through your mover. Treatment is extra. Ask whether your quote includes either.' },
    { q: 'Can I ship outdoor furniture to New Zealand?', a: 'Yes, clean and dry. Wicker and untreated timber pieces are the ones most likely to be inspected or treated.' }
  ],
  next: [
    { href: R.customs, label: 'NZ customs rules for personal effects', why: 'The duty and GST side of the same border.' },
    { href: R.checklist, label: 'Moving to New Zealand checklist', why: 'When to clean, sell and sort in the run-up to packing day.' },
    { href: R.calculator, label: 'Work out your shipment volume', why: 'Once you know what is going.' }
  ]
};

export const seaVsAir = {
  path: R.seaVsAir,
  template: 'guide',
  title: 'Sea vs Air Freight to New Zealand | Which to Use for Your Move',
  h1: 'Sea against air freight to New Zealand',
  lede:
    'Sea freight is how nearly every household gets to New Zealand. Air freight is how the first few boxes get there while you wait. Here is how to decide what goes which way.',
  description:
    'Sea against air freight for a move to New Zealand: cost, transit time, what each suits, and why most families split their shipment between the two.',
  published: PUB,
  updated: PUB,
  crumbs: gc({ href: R.seaVsAir, label: 'Sea against air' }),
  sections: ['The short answer', 'Side by side', 'The split shipment', 'What should go by air', 'When air makes sense for everything'],
  blocks: [
    {
      type: 'answer',
      paragraphs: [
        'Ship the household by sea and, if you need them quickly, send a small consignment of essentials by air. Air freight to New Zealand costs several times as much per cubic metre as sea, and the gap is largest on the long routes from Europe and North America, where the time saving is also largest.',
        'From Australia the arithmetic is different: sea transit is short enough that many families send everything by sea and simply pack a bigger suitcase.'
      ]
    },
    { type: 'h2', text: 'The short answer' },
    {
      type: 'p',
      text: 'Sea for furniture, books, kitchenware and anything you can live without for a few months. Air for work equipment, children\'s things, bedding and the clothes for the season you arrive into — remember that New Zealand\'s seasons are the reverse of the Northern Hemisphere\'s.'
    },
    { type: 'h2', text: 'Side by side' },
    {
      type: 'table',
      caption: 'Sea against air freight to New Zealand. Transit times are planning ranges and vary by origin.',
      head: ['', 'Sea freight', 'Air freight'],
      rows: [
        ['Door to door from the UK or Europe', '10–16 weeks', '1–3 weeks'],
        ['Door to door from North America', '8–15 weeks', '1–3 weeks'],
        ['Door to door from Australia', '4–8 weeks', 'About 1–2 weeks'],
        ['Cost per cubic metre', 'Lowest, especially in a full container', 'Several times higher; charged on volume or weight, whichever is greater'],
        ['Best for', 'Furniture and most of a household', 'A few boxes of essentials'],
        ['Customs and MPI', 'The same process', 'The same process']
      ]
    },
    { type: 'h2', text: 'The split shipment' },
    {
      type: 'p',
      text: 'Most families moving from the UK, Europe or North America send a small air consignment — often a cubic metre or two — and the rest by sea. It costs more than sending everything by sea, and much less than living in a furnished rental with nothing of your own for three months, or buying things twice.'
    },
    { type: 'h2', text: 'What should go by air' },
    {
      type: 'ul',
      items: [
        'Clothes for the season you arrive into, and for work.',
        'Children\'s school things and a few favourite toys.',
        'A laptop, documents you need to keep with you, and anything you cannot replace.',
        'Bedding and towels, if you are moving into an unfurnished home.',
        'Kitchen basics, if you are not.'
      ]
    },
    {
      type: 'p',
      text: 'Keep passports, visas, certificates and anything valuable in your hand luggage, not in either shipment.'
    },
    { type: 'h2', text: 'When air makes sense for everything' },
    {
      type: 'p',
      text: 'For a single person or a couple with only a few boxes and suitcases, a sea minimum charge can make a very small shipment poor value, and air — or [excess baggage](/uk/services/excess-baggage-to-new-zealand/) — may come out closer than you would expect. Ask for both prices.'
    }
  ],
  faqs: [
    { q: 'Is air freight to New Zealand charged by weight or volume?', a: 'By whichever is greater once volume is converted to a chargeable weight. Bulky, light items like bedding cost more by air than their weight suggests.' },
    { q: 'Do air shipments go through MPI too?', a: 'Yes. The same customs and biosecurity rules apply, and an air shipment with a pair of muddy boots in it waits just as long.' }
  ],
  next: [
    { href: R.checklist, label: 'Moving to New Zealand checklist', why: 'When to book each shipment.' },
    { href: R.calculator, label: 'Work out your shipment volume', why: 'Split it into the air part and the sea part.' },
    { href: R.compareQuotes, label: 'How to compare removal quotes', why: 'Check what each price actually includes.' }
  ]
};

export const checklist = {
  path: R.checklist,
  template: 'guide',
  title: 'Moving to New Zealand Checklist | 6 Months to Arrival',
  h1: 'Moving to New Zealand checklist',
  lede:
    'What to do, and when, for an international move to New Zealand — from six months out to the week after you land.',
  description:
    'A moving to New Zealand checklist from six months out to arrival: visas, quotes, biosecurity cleaning, customs documents, packing and delivery.',
  published: PUB,
  updated: REVIEWED,
  crumbs: gc({ href: R.checklist, label: 'Checklist' }),
  sections: ['Six months before', 'Three months before', 'One month before', 'The week of the move', 'After you arrive'],
  blocks: [
    {
      type: 'answer',
      paragraphs: [
        'The long lead times on a move to New Zealand come from two places: the sea voyage (from the UK or Europe, well over two months) and the paperwork on both sides. Start with your visa and your volume, book the move around your own arrival date, and leave a clear month before packing day to sort, sell and clean.'
      ]
    },
    { type: 'h2', text: 'Six months before' },
    {
      type: 'ul',
      items: [
        'Check two dates: that you will hold your visa before your goods land, and that you will have been away for the full 21 months if you have lived in New Zealand before. Miss either and you may [pay duty and GST](/guides/new-zealand-customs-personal-effects/).',
        'Decide broadly what is coming. Freight is priced by volume, so size matters more than weight. If you plan to rent, ask agents what is included: do not assume furniture, a fridge or a washing machine.',
        'Use the [volume calculator](/tools/moving-volume-calculator/) for a first estimate.',
        'Ask two or three movers for surveys. Compare them with [our quote checklist](/guides/comparing-international-removal-quotes/).'
      ]
    },
    { type: 'h2', text: 'Three months before' },
    {
      type: 'ul',
      items: [
        'Book the move. From the UK, Europe or North America, the packing date is often ten to twelve weeks before you want your goods.',
        'Start the [NZCS 218 customs form](https://www.customs.govt.nz/globalassets/documents/nzcs-forms/nzcs-218-bring-personal-household-items-new-zealand.pdf) and MPI\'s supplementary declaration.',
        'Decide on air freight for essentials — see [sea against air](/guides/sea-vs-air-freight-to-new-zealand/).',
        'Get vet advice early if you are relocating pets; MPI import requirements for animals take months and are handled by specialist pet shippers.',
        'Decide on the car. You need a year\'s ownership for the customs concession, and most left-hand-drive cars under 20 years old cannot be registered at all.'
      ]
    },
    { type: 'h2', text: 'One month before' },
    {
      type: 'ul',
      items: [
        'Clean everything that has been outdoors: tools, bikes, boots, camping and sports gear, outdoor furniture. Let it dry. See the [biosecurity guide](/guides/new-zealand-biosecurity-what-you-cannot-bring/).',
        'Use up or give away food, plants and garden chemicals — none of it should be packed.',
        'Gather documents: passports for every adult, visas, and receipts showing when you bought expensive items. If you do not qualify for the concession, proof of age cuts the bill by up to half.',
        'Sell or donate what is not coming. It is cheaper than shipping it to sell in New Zealand.'
      ]
    },
    { type: 'h2', text: 'The week of the move' },
    {
      type: 'ul',
      items: [
        'Set aside what travels with you — passports, documents, medicines, valuables — somewhere the packers will not touch.',
        'Check the inventory before you sign it. NZ Customs and MPI both work from it, so "misc. garage" is worth rewriting as a proper list.',
        'Keep a copy of the inventory and the shipping documents with you.',
        'Write down every country you visited in the last two months. The customs form asks.'
      ]
    },
    { type: 'h2', text: 'After you arrive' },
    {
      type: 'ul',
      items: [
        'Send your completed form NZCS 218 and supporting documents if you have not already. Customs will not start until it has everything.',
        'Answer Customs and MPI queries the same day. If there is something to pay, the goods are released only once it is paid.',
        'Confirm the delivery address and access — steps, driveway, parking — or arrange storage until you have a home.'
      ]
    }
  ],
  next: [
    { href: R.customs, label: 'NZ customs rules for personal effects', why: 'The documents on this list, explained.' },
    { href: R.destinations, label: 'Where in New Zealand we deliver', why: 'Arrival ports and delivery by city.' },
    { href: R.global, label: 'Get a quote for your route', why: 'Choose the country you are moving from.' }
  ]
};

export const compareQuotes = {
  path: R.compareQuotes,
  template: 'guide',
  title: 'How to Compare International Removal Quotes to New Zealand',
  h1: 'How to compare international removal quotes',
  lede:
    'Two quotes for a move to New Zealand are only comparable if they measure the same volume, go to the same place and include the same things. This is the checklist to get there.',
  description:
    'How to compare removal quotes for a move to New Zealand: volume, door-to-door scope, and the charges most often missing, from MPI inspection to insurance.',
  published: PUB,
  updated: REVIEWED,
  crumbs: gc({ href: R.compareQuotes, label: 'Comparing quotes' }),
  sections: ['Line up four things first', 'The charges most often left out', 'Red flags', 'Questions to ask in writing', 'Why volume decides which quote is cheaper'],
  blocks: [
    {
      type: 'answer',
      paragraphs: [
        'A much cheaper quote on a long international lane is almost always a smaller quote: a lower volume estimate, a delivery to the port rather than your door, or New Zealand charges left for you to pay on arrival. The freight itself costs every mover roughly the same.',
        'Line the quotes up on volume and scope first, then go through the list of commonly excluded charges below. The answers usually explain the whole difference.'
      ]
    },
    { type: 'h2', text: 'Line up four things first' },
    {
      type: 'ol',
      items: [
        '**The volume.** If one mover surveyed and another estimated from a phone call, compare both against the [published inventory](/tools/moving-volume-calculator/#volume-assumptions).',
        '**The endpoint.** Door to door, or to a New Zealand port? "To Auckland" can mean either.',
        '**The service level.** Full export packing, or you pack the cartons? Unpacking and reassembly, or delivery to the room?',
        '**The route.** Shared container or your own, and which arrival port. A South Island move landing in Auckland has a long leg still to come.'
      ]
    },
    { type: 'h2', text: 'The charges most often left out' },
    {
      type: 'ol',
      items: [
        '**New Zealand destination charges** — port and depot handling, devanning, delivery. The largest and most common omission.',
        '**Customs clearance and broker fees** in New Zealand.',
        '**MPI inspection.** Sea containers are always inspected, and MPI charges by the number of items it checks. A quote that calls this "if required" has left out a cost you will pay.',
        '**Marine transit insurance.** Rarely included as standard; carrier liability is nowhere near replacement value.',
        '**Long carry, stairs and shuttle vehicles** — common at New Zealand hillside homes.',
        '**Crating** for glass, marble, artwork and pianos, built to the ISPM 15 standard.',
        '**Storage**, at either end, and any port charges if goods cannot be cleared on arrival.',
        '**Duty and GST** on items that fall outside the concession — no mover can absorb an assessment.'
      ]
    },
    { type: 'h2', text: 'Red flags' },
    {
      type: 'ul',
      items: [
        'A price given without any survey for more than a few boxes.',
        'No written list of exclusions.',
        'A cubic-metre figure well below every other quote.',
        'Pressure to pay the full amount long before collection.'
      ]
    },
    { type: 'h2', text: 'Questions to ask in writing' },
    {
      type: 'p',
      text: 'Copy these into an email to every mover, so the answers line up:'
    },
    {
      type: 'ol',
      items: [
        'How many cubic metres is this price based on, and was it surveyed or estimated?',
        'Is it to my door, and which floor or how many steps does that assume?',
        'Which New Zealand port will it land at, and is the road leg from there included?',
        'Does it include customs clearance, the Goods Levy and MPI inspection fees?',
        'What happens to the price if the measured volume is 10% higher or lower?',
        'How long can my goods wait in New Zealand before storage is charged, and at what rate?',
        'What is the insurance excess, and are boxes I pack myself covered?'
      ]
    },
    { type: 'h2', text: 'Why volume decides which quote is cheaper' },
    {
      type: 'p',
      text: 'Suppose one mover quotes for 18 m³ and another for 22 m³. If your home really measures 22, the first price will rise by more than a fifth when the crew arrives. If it measures 18, the second mover has charged you for four cubic metres of air. Until both use the same figure, you cannot tell which is cheaper. Work out your own number first and ask both to price it.'
    }
  ],
  next: [
    { href: R.uk.cost, label: 'What a move from the UK costs', why: 'Planning ranges for the UK lane.' },
    { href: R.us.cost, label: 'What a move from the USA costs', why: 'Planning ranges for North America.' },
    { href: R.biosecurity, label: 'Biosecurity: what you cannot bring', why: 'The source of the most common surprise charge.' }
  ]
};
