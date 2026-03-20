import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

config({ path: ".env.local" });

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const temples = [
  {
    slug: "arulmigu-meenakshi-amman-madurai",
    name: "Arulmigu Meenakshi Amman Temple",
    deity: "Meenakshi Amman (Parvati)",
    description:
      "One of the most iconic temples in India, the Meenakshi Amman Temple is dedicated to Goddess Meenakshi (Parvati) and Lord Sundareswarar (Shiva). The temple complex covers 14 acres and features 14 gopurams (gateway towers), with the tallest rising to 170 feet.",
    history:
      "The temple was originally built by Kulasekara Pandya, but the current structure dates largely to the Nayak period (16th–18th century). Thirumalai Nayak made significant contributions to the temple's expansion.",
    address: "Madurai Main, Madurai",
    district: "Madurai",
    pincode: "625001",
    latitude: 9.9195,
    longitude: 78.1193,
    poojaTimings: "5:00 AM – 12:30 PM, 4:00 PM – 9:30 PM",
    isVerified: true,
  },
  {
    slug: "ramanathaswamy-rameswaram",
    name: "Ramanathaswamy Temple",
    deity: "Lord Shiva (Ramanathaswamy)",
    description:
      "One of the twelve Jyotirlinga temples and one of the Char Dham pilgrimage sites. Famous for its magnificent corridors, the longest in any Hindu temple in India, stretching over 1,200 meters.",
    history:
      "Legend says Lord Rama worshipped Lord Shiva here to absolve the sin of killing Ravana. The temple was expanded over centuries by various Pandya and Nayak rulers.",
    address: "Rameswaram Island, Rameswaram",
    district: "Ramanathapuram",
    pincode: "623526",
    latitude: 9.2881,
    longitude: 79.3174,
    poojaTimings: "5:00 AM – 1:00 PM, 4:00 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "brihadeeswarar-thanjavur",
    name: "Brihadeeswarar Temple (Big Temple)",
    deity: "Lord Shiva (Brihadeeswarar)",
    description:
      "A UNESCO World Heritage Site and one of the greatest examples of Chola architecture. The vimana (tower) rises 216 feet and is one of the tallest in the world. The Nandi statue at the entrance weighs 25 tons.",
    history:
      "Built by Raja Raja Chola I in 1010 AD. The temple is a testament to the grandeur of the Chola dynasty and their devotion to Lord Shiva.",
    address: "Membalam Road, Thanjavur",
    district: "Thanjavur",
    pincode: "613001",
    latitude: 10.7828,
    longitude: 79.1318,
    poojaTimings: "6:00 AM – 12:30 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "nataraja-chidambaram",
    name: "Thillai Nataraja Temple",
    deity: "Lord Shiva (Nataraja)",
    description:
      "One of the Pancha Bootha Sthalams representing the element of Akasha (space). Famous for the cosmic dance of Nataraja (Ananda Tandava) and the Chidambara Rahasyam — the secret of Chidambaram.",
    history:
      "Ancient temple with origins dating to the 2nd century CE. Expanded significantly during the Chola period. One of the few temples managed by Dikshitars (hereditary priests).",
    address: "Car Street, Chidambaram",
    district: "Cuddalore",
    pincode: "608001",
    latitude: 11.3993,
    longitude: 79.6937,
    poojaTimings: "6:00 AM – 12:00 PM, 4:30 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "kapaleeshwarar-mylapore",
    name: "Kapaleeshwarar Temple",
    deity: "Lord Shiva (Kapaleeshwarar)",
    description:
      "A prominent Shiva temple in the Mylapore neighborhood of Chennai, built in the Dravidian architectural style. The temple is one of the 276 Paadal Petra Sthalams praised in the Thevaram hymns.",
    address: "Mylapore, Chennai",
    district: "Chennai",
    pincode: "600004",
    latitude: 13.0339,
    longitude: 80.2694,
    poojaTimings: "5:30 AM – 12:00 PM, 4:00 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "ranganathaswamy-srirangam",
    name: "Sri Ranganathaswamy Temple",
    deity: "Lord Vishnu (Ranganatha)",
    description:
      "The largest functioning Hindu temple in the world, covering 156 acres with 7 concentric walls (prakarams) and 21 gopurams. It is the foremost of the 108 Divya Desams.",
    history:
      "The temple's origins are ancient and legendary. Significant expansions were made by various dynasties including the Cholas, Pandyas, Hoysalas, and Vijayanagara rulers.",
    address: "Srirangam, Tiruchirappalli",
    district: "Tiruchirappalli",
    pincode: "620006",
    latitude: 10.8627,
    longitude: 78.6874,
    poojaTimings: "6:00 AM – 1:00 PM, 3:15 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "murugan-thiruchendur",
    name: "Arulmigu Subramaniaswamy Temple, Thiruchendur",
    deity: "Lord Murugan (Subramaniaswamy)",
    description:
      "One of the six Arupadai Veedu (battle camps) of Lord Murugan. This is the only Murugan temple situated on the seashore. It is revered as the place where Murugan defeated the demon Surapadman.",
    address: "Thiruchendur",
    district: "Thoothukudi",
    pincode: "628215",
    latitude: 8.4968,
    longitude: 78.1188,
    poojaTimings: "5:30 AM – 1:00 PM, 4:00 PM – 9:30 PM",
    isVerified: true,
  },
  {
    slug: "murugan-palani",
    name: "Arulmigu Dhandayuthapani Swamy Temple, Palani",
    deity: "Lord Murugan (Dhandayuthapani)",
    description:
      "One of the six Arupadai Veedu of Lord Murugan, situated atop Palani Hills. The idol of Lord Murugan here was crafted by Sage Bogar using Navapashanam (nine poisonous substances).",
    address: "Palani Hills, Palani",
    district: "Dindigul",
    pincode: "624601",
    latitude: 10.4386,
    longitude: 77.5204,
    poojaTimings: "6:00 AM – 12:30 PM, 4:00 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "arunachaleswarar-thiruvannamalai",
    name: "Arunachaleswarar Temple",
    deity: "Lord Shiva (Arunachaleswarar)",
    description:
      "One of the Pancha Bootha Sthalams representing the element of fire. The temple sits at the base of Arunachala Hill, around which devotees perform the sacred Girivalam (circumambulation) especially on full moon nights.",
    history:
      "One of the oldest temples in South India with inscriptions dating back to the 9th century. Associated with the teachings of Ramana Maharshi who lived on Arunachala Hill.",
    address: "Thiruvannamalai",
    district: "Thiruvannamalai",
    pincode: "606601",
    latitude: 12.2304,
    longitude: 79.0688,
    poojaTimings: "5:30 AM – 12:30 PM, 3:30 PM – 9:30 PM",
    isVerified: true,
  },
  {
    slug: "jambukeswarar-thiruvanaikaval",
    name: "Jambukeswarar Temple, Thiruvanaikaval",
    deity: "Lord Shiva (Jambukeswarar)",
    description:
      "One of the Pancha Bootha Sthalams representing the element of water. The lingam in the sanctum is partially submerged in water that seeps from an underground spring, symbolizing the water element.",
    address: "Thiruvanaikaval, Tiruchirappalli",
    district: "Tiruchirappalli",
    pincode: "620005",
    latitude: 10.8530,
    longitude: 78.7102,
    poojaTimings: "6:00 AM – 12:30 PM, 3:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "ekambareswarar-kanchipuram",
    name: "Ekambareswarar Temple",
    deity: "Lord Shiva (Ekambareswarar)",
    description:
      "One of the Pancha Bootha Sthalams representing the element of earth. The temple covers 25 acres and is one of the largest in India. The sacred mango tree in the temple is believed to be over 3,500 years old.",
    address: "Kanchipuram",
    district: "Kanchipuram",
    pincode: "631502",
    latitude: 12.8480,
    longitude: 79.6996,
    poojaTimings: "6:00 AM – 12:30 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "nellaiappar-tirunelveli",
    name: "Nellaiappar Temple",
    deity: "Lord Shiva (Nellaiappar)",
    description:
      "A twin temple dedicated to Lord Shiva (Nellaiappar) and Goddess Parvati (Kanthimathi Amman). Famous for its musical pillars — when struck, each pillar produces a different musical note.",
    address: "Tirunelveli Town, Tirunelveli",
    district: "Tirunelveli",
    pincode: "627006",
    latitude: 8.7288,
    longitude: 77.6898,
    poojaTimings: "5:30 AM – 12:30 PM, 4:00 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "vaitheeswaran-koil",
    name: "Vaitheeswaran Koil",
    deity: "Lord Shiva (Vaitheeswaran)",
    description:
      "A temple dedicated to Lord Shiva as the God of healing. Devotees believe that prayers here can cure diseases. The temple is also famous for Nadi astrology readings available in the surrounding area.",
    address: "Vaitheeswaran Koil, Nagapattinam",
    district: "Nagapattinam",
    pincode: "609117",
    latitude: 11.2343,
    longitude: 79.7019,
    poojaTimings: "6:00 AM – 12:00 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "kumbeswarar-kumbakonam",
    name: "Kumbeswarar Temple",
    deity: "Lord Shiva (Kumbeswarar)",
    description:
      "The largest Shiva temple in Kumbakonam. Legend says Lord Shiva broke a pot (kumbha) of amrit here, and the nectar mixed with sand to form the Shiva Lingam. The Mahamaham festival held here every 12 years draws millions.",
    address: "Kumbakonam",
    district: "Thanjavur",
    pincode: "612001",
    latitude: 10.9617,
    longitude: 79.3881,
    poojaTimings: "6:00 AM – 12:30 PM, 4:00 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "kamakshi-amman-kanchipuram",
    name: "Kamakshi Amman Temple",
    deity: "Goddess Kamakshi (Parvati)",
    description:
      "One of the three most important Shakti Peethas in India. Adi Shankaracharya is believed to have installed the Sri Chakra here and established it as a center of Shakti worship.",
    address: "Kanchipuram",
    district: "Kanchipuram",
    pincode: "631502",
    latitude: 12.8420,
    longitude: 79.7123,
    poojaTimings: "5:30 AM – 12:00 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "thyagarajar-thiruvarur",
    name: "Thyagaraja Temple, Thiruvarur",
    deity: "Lord Shiva (Thyagaraja / Vanmikanathar)",
    description:
      "One of the Saptha Vidanga Sthalams where Lord Shiva is depicted in a dancing posture. The temple tank, Kamalalayam, is one of the largest temple tanks in Tamil Nadu. The annual chariot festival features one of the largest temple chariots in Asia.",
    address: "Thiruvarur",
    district: "Thiruvarur",
    pincode: "610001",
    latitude: 10.7725,
    longitude: 79.6354,
    poojaTimings: "6:00 AM – 12:30 PM, 4:00 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "murugan-swamimalai",
    name: "Swaminatha Swamy Temple, Swamimalai",
    deity: "Lord Murugan (Swaminatha)",
    description:
      "One of the six Arupadai Veedu of Lord Murugan. This temple is unique because here Murugan is said to have taught the meaning of the Pranava Mantra (Om) to his own father, Lord Shiva — hence the name Swaminatha (teacher of his father).",
    address: "Swamimalai, Kumbakonam",
    district: "Thanjavur",
    pincode: "612302",
    latitude: 10.9572,
    longitude: 79.3305,
    poojaTimings: "6:00 AM – 12:30 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "sarangapani-kumbakonam",
    name: "Sarangapani Temple",
    deity: "Lord Vishnu (Sarangapani)",
    description:
      "One of the 108 Divya Desams and the largest Vishnu temple in Kumbakonam. The temple's 12-storey rajagopuram is one of the tallest in South India at 173 feet.",
    address: "Kumbakonam",
    district: "Thanjavur",
    pincode: "612001",
    latitude: 10.9609,
    longitude: 79.3919,
    poojaTimings: "6:30 AM – 12:00 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "murugan-thiruparankundram",
    name: "Arulmigu Subramaniaswamy Temple, Thiruparankundram",
    deity: "Lord Murugan (Subramaniaswamy)",
    description:
      "One of the six Arupadai Veedu of Lord Murugan. This is a rock-cut temple carved into a hillside, considered the site where Lord Murugan married Deivanai after defeating the demon Surapadman.",
    address: "Thiruparankundram, Madurai",
    district: "Madurai",
    pincode: "625005",
    latitude: 9.8806,
    longitude: 78.0701,
    poojaTimings: "5:30 AM – 1:00 PM, 3:30 PM – 9:00 PM",
    isVerified: true,
  },
  {
    slug: "parthasarathy-triplicane",
    name: "Parthasarathy Temple",
    deity: "Lord Vishnu (Parthasarathy / Krishna)",
    description:
      "One of the 108 Divya Desams, this is one of the oldest temples in Chennai. Lord Vishnu is worshipped in five forms here — Narasimha, Rama, Gajendra Varada, Ranganatha, and Krishna as Parthasarathy.",
    address: "Triplicane, Chennai",
    district: "Chennai",
    pincode: "600005",
    latitude: 13.0570,
    longitude: 80.2780,
    poojaTimings: "6:30 AM – 12:00 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "srivilliputhur-andal",
    name: "Srivilliputhur Andal Temple",
    deity: "Goddess Andal (Nachiyar)",
    description:
      "The official symbol of the Government of Tamil Nadu — the temple's gopuram appears on the state emblem. Dedicated to Andal, one of the 12 Alvars and the only female Alvar saint, who is believed to have merged with Lord Vishnu.",
    address: "Srivilliputhur",
    district: "Virudhunagar",
    pincode: "626125",
    latitude: 9.5119,
    longitude: 77.6340,
    poojaTimings: "6:00 AM – 12:30 PM, 4:00 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "thanumalayan-suchindram",
    name: "Thanumalayan Temple (Sthanumalayan)",
    deity: "Sthanumalayan (Shiva, Vishnu, Brahma — Trinity)",
    description:
      "A rare temple dedicated to the Hindu Trinity — Brahma, Vishnu, and Shiva — worshipped together as a single deity (Sthanu + Mal + Ayan). Famous for its 18-foot Hanuman statue and musical pillars.",
    address: "Suchindram, Kanyakumari",
    district: "Kanyakumari",
    pincode: "629704",
    latitude: 8.1516,
    longitude: 77.4668,
    poojaTimings: "5:00 AM – 12:30 PM, 4:30 PM – 8:30 PM",
    isVerified: true,
  },
  {
    slug: "devi-karumariamman-thiruverkadu",
    name: "Arulmigu Karumariamman Temple, Thiruverkadu",
    deity: "Goddess Karumariamman (Mariamman)",
    description:
      "One of the most popular Amman temples in the Chennai region. Devotees flock here especially during Fridays and during the Tamil month of Aadi. The temple is known for its powerful Amman deity and fire-walking festival.",
    address: "Thiruverkadu, Chennai",
    district: "Chennai",
    pincode: "600077",
    latitude: 13.0680,
    longitude: 80.1306,
    poojaTimings: "5:30 AM – 12:30 PM, 4:00 PM – 9:00 PM",
    isVerified: true,
  },
];

async function main() {
  console.log("Seeding temples...");

  for (const temple of temples) {
    await prisma.temple.upsert({
      where: { slug: temple.slug },
      update: temple,
      create: temple,
    });
  }

  console.log(`Seeded ${temples.length} temples.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
