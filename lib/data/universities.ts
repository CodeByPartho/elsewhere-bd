export type UniversityType = "Public" | "Private" | "International Branch";

export type University = {
  slug: string;
  name: string;
  shortName: string;
  country: "India" | "Malaysia";
  city: string;
  state: string;
  type: UniversityType;
  established: number;
  accreditation: string;
  subjects: string[];
  levels: string[];
  tuitionBand: string;
  summary: string;
  officialUrl: string;
  lastVerified: string;
};

export const universities: University[] = [
  {
    "slug": "indian-institute-of-technology-delhi",
    "name": "Indian Institute of Technology Delhi",
    "shortName": "IIT Delhi",
    "country": "India",
    "city": "New Delhi",
    "state": "Delhi",
    "type": "Public",
    "established": 1961,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Design",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.5L – 5.0L / year (foreign nationals via JEE/ICCR)",
    "summary": "Premier Indian public technical research university in Hauz Khas, New Delhi, renowned for engineering, AI, and postgraduate research programs.",
    "officialUrl": "https://home.iitd.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "indian-institute-of-technology-bombay",
    "name": "Indian Institute of Technology Bombay",
    "shortName": "IIT Bombay",
    "country": "India",
    "city": "Mumbai",
    "state": "Maharashtra",
    "type": "Public",
    "established": 1958,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Design",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.5L – 5.5L / year (international category)",
    "summary": "Flagship public engineering and design research institution in Powai, Mumbai, offering globally respected undergraduate and doctoral degrees.",
    "officialUrl": "https://www.iitb.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "indian-institute-of-technology-madras",
    "name": "Indian Institute of Technology Madras",
    "shortName": "IIT Madras",
    "country": "India",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "type": "Public",
    "established": 1959,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Data Science",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.5L – 5.0L / year (international category)",
    "summary": "Top-ranked public engineering institute in Chennai known for deep-tech innovation, research parks, and flexible interdisciplinary programs.",
    "officialUrl": "https://www.iitm.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "indian-institute-of-technology-kharagpur",
    "name": "Indian Institute of Technology Kharagpur",
    "shortName": "IIT Kharagpur",
    "country": "India",
    "city": "Kharagpur",
    "state": "West Bengal",
    "type": "Public",
    "established": 1951,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Architecture",
      "Law",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.5L – 4.8L / year (international category)",
    "summary": "India's oldest IIT, located near Kolkata in West Bengal—a geographically close flagship option for Bangladeshi STEM and architecture applicants.",
    "officialUrl": "https://www.iitkgp.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "indian-institute-of-technology-kanpur",
    "name": "Indian Institute of Technology Kanpur",
    "shortName": "IIT Kanpur",
    "country": "India",
    "city": "Kanpur",
    "state": "Uttar Pradesh",
    "type": "Public",
    "established": 1959,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Sciences",
      "Economics",
      "Design"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.5L – 5.0L / year (international category)",
    "summary": "Leading public research institute with strong aerospace, computer science, electrical engineering, and quantitative economics faculties.",
    "officialUrl": "https://www.iitk.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "indian-institute-of-technology-roorkee",
    "name": "Indian Institute of Technology Roorkee",
    "shortName": "IIT Roorkee",
    "country": "India",
    "city": "Roorkee",
    "state": "Uttarakhand",
    "type": "Public",
    "established": 1847,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Architecture",
      "Computer Science",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.5L – 4.8L / year (international category)",
    "summary": "Asia's oldest technical institution, recognized for civil engineering, hydrology, architecture, and active SAARC postgraduate admission tracks.",
    "officialUrl": "https://www.iitr.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "indian-institute-of-technology-guwahati",
    "name": "Indian Institute of Technology Guwahati",
    "shortName": "IIT Guwahati",
    "country": "India",
    "city": "Guwahati",
    "state": "Assam",
    "type": "Public",
    "established": 1994,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Design",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.4L – 4.8L / year (international category)",
    "summary": "Scenic residential public technical university in Northeast India, located close to Bangladesh with renowned design and engineering schools.",
    "officialUrl": "https://www.iitg.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "indian-institute-of-science-bengaluru",
    "name": "Indian Institute of Science",
    "shortName": "IISc Bengaluru",
    "country": "India",
    "city": "Bengaluru",
    "state": "Karnataka",
    "type": "Public",
    "established": 1909,
    "accreditation": "Institution of Eminence / NAAC A++",
    "subjects": [
      "Sciences",
      "Engineering",
      "Computer Science",
      "Data Science"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.0L – 4.5L / year (international postgraduate/UG)",
    "summary": "India's foremost scientific research university in Bengaluru, offering research-intensive BS, MTech, and PhD tracks across core sciences and computing.",
    "officialUrl": "https://www.iisc.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "jawaharlal-nehru-university",
    "name": "Jawaharlal Nehru University",
    "shortName": "JNU",
    "country": "India",
    "city": "New Delhi",
    "state": "Delhi",
    "type": "Public",
    "established": 1969,
    "accreditation": "Central University / NAAC A++",
    "subjects": [
      "Social Sciences",
      "International Relations",
      "Languages",
      "Sciences",
      "Computer Science"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.0L – 2.2L / year (foreign national quota)",
    "summary": "Renowned central university in New Delhi widely chosen by South Asian scholars for international relations, economics, life sciences, and humanities.",
    "officialUrl": "https://www.jnu.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "jadavpur-university",
    "name": "Jadavpur University",
    "shortName": "JU Kolkata",
    "country": "India",
    "city": "Kolkata",
    "state": "West Bengal",
    "type": "Public",
    "established": 1955,
    "accreditation": "State Public University / NAAC A+",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Arts & Humanities",
      "Sciences",
      "Architecture"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 0.8L – 2.5L / year (foreign student category)",
    "summary": "Highly regarded public research university in Kolkata with strong cultural ties to Bangladesh and standout engineering and humanities faculties.",
    "officialUrl": "https://jadavpuruniversity.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "university-of-calcutta",
    "name": "University of Calcutta",
    "shortName": "CU Kolkata",
    "country": "India",
    "city": "Kolkata",
    "state": "West Bengal",
    "type": "Public",
    "established": 1857,
    "accreditation": "State Public University / NAAC A",
    "subjects": [
      "Arts & Humanities",
      "Sciences",
      "Business",
      "Law",
      "Social Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 0.6L – 1.8L / year (international category)",
    "summary": "Historic public multidisciplinary university in Kolkata offering accessible undergraduate and postgraduate programs close to Bangladesh.",
    "officialUrl": "https://www.caluniv.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "jamia-millia-islamia",
    "name": "Jamia Millia Islamia",
    "shortName": "JMI",
    "country": "India",
    "city": "New Delhi",
    "state": "Delhi",
    "type": "Public",
    "established": 1920,
    "accreditation": "Central University / NAAC A++",
    "subjects": [
      "Engineering",
      "Media",
      "Architecture",
      "Law",
      "Business",
      "Arts & Humanities"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.5L – 3.5L / year (foreign / SAARC seats)",
    "summary": "Central university in New Delhi with dedicated international admissions, well known for mass communication, architecture, engineering, and law.",
    "officialUrl": "https://www.jmi.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "banaras-hindu-university",
    "name": "Banaras Hindu University",
    "shortName": "BHU",
    "country": "India",
    "city": "Varanasi",
    "state": "Uttar Pradesh",
    "type": "Public",
    "established": 1916,
    "accreditation": "Central University / NAAC A",
    "subjects": [
      "Sciences",
      "Health Sciences",
      "Business",
      "Arts & Humanities",
      "Law"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.0L – 3.0L / year (foreign student portal)",
    "summary": "One of Asia's largest residential public universities, welcoming ICCR and self-financed South Asian students across 140+ departments.",
    "officialUrl": "https://www.bhu.ac.in/Site/Home/1_2_7047_Main-Site",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "aligarh-muslim-university",
    "name": "Aligarh Muslim University",
    "shortName": "AMU",
    "country": "India",
    "city": "Aligarh",
    "state": "Uttar Pradesh",
    "type": "Public",
    "established": 1920,
    "accreditation": "Central University / NAAC A+",
    "subjects": [
      "Engineering",
      "Health Sciences",
      "Business",
      "Law",
      "Sciences",
      "Arts & Humanities"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.2L – 3.2L / year (international category)",
    "summary": "Historic residential central university in Uttar Pradesh with dedicated international student hostels and strong medicine, law, and engineering schools.",
    "officialUrl": "https://www.amu.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "university-of-hyderabad",
    "name": "University of Hyderabad",
    "shortName": "UoH",
    "country": "India",
    "city": "Hyderabad",
    "state": "Telangana",
    "type": "Public",
    "established": 1974,
    "accreditation": "Central University / Institution of Eminence",
    "subjects": [
      "Sciences",
      "Computer Science",
      "Social Sciences",
      "Economics",
      "Media"
    ],
    "levels": [
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.2L – 2.6L / year (foreign national quota)",
    "summary": "Premier postgraduate public research university in Hyderabad offering integrated master's and doctoral degrees through ICCR and direct international entry.",
    "officialUrl": "https://uohyd.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "anna-university",
    "name": "Anna University",
    "shortName": "Anna Univ",
    "country": "India",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "type": "Public",
    "established": 1978,
    "accreditation": "State Public University / NAAC A++",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Architecture",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.5L – 4.5L / year (FN/CIWGC quota)",
    "summary": "Leading state technical university in Chennai with a dedicated Centre for International Relations managing Foreign National engineering admissions.",
    "officialUrl": "https://www.annauniv.edu/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "savitribai-phule-pune-university",
    "name": "Savitribai Phule Pune University",
    "shortName": "SPPU",
    "country": "India",
    "city": "Pune",
    "state": "Maharashtra",
    "type": "Public",
    "established": 1949,
    "accreditation": "State Public University / NAAC A+",
    "subjects": [
      "Computer Science",
      "Business",
      "Sciences",
      "Social Sciences",
      "Media"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.2L – 2.8L / year (International Centre)",
    "summary": "Major public university in Pune hosting one of India's largest international student communities across IT, commerce, and postgraduate sciences.",
    "officialUrl": "https://www.unipune.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "university-of-mumbai",
    "name": "University of Mumbai",
    "shortName": "MU",
    "country": "India",
    "city": "Mumbai",
    "state": "Maharashtra",
    "type": "Public",
    "established": 1857,
    "accreditation": "State Public University / NAAC A++",
    "subjects": [
      "Business",
      "Computer Science",
      "Law",
      "Media",
      "Arts & Humanities"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.0L – 2.8L / year (varies by affiliated college)",
    "summary": "Historic public university in India's financial capital offering commerce, finance, law, media, and STEM pathways across city campuses.",
    "officialUrl": "https://mu.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "panjab-university",
    "name": "Panjab University",
    "shortName": "PU Chandigarh",
    "country": "India",
    "city": "Chandigarh",
    "state": "Chandigarh",
    "type": "Public",
    "established": 1882,
    "accreditation": "State Public University / NAAC A++",
    "subjects": [
      "Engineering",
      "Law",
      "Business",
      "Health Sciences",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.4L – 3.2L / year (international quota)",
    "summary": "Well-established public residential university in planned city Chandigarh with recognized programs in pharmacy, law, management, and sciences.",
    "officialUrl": "https://puchd.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "visva-bharati-university",
    "name": "Visva-Bharati University",
    "shortName": "Visva-Bharati",
    "country": "India",
    "city": "Santiniketan",
    "state": "West Bengal",
    "type": "Public",
    "established": 1921,
    "accreditation": "Central University / Institute of National Importance",
    "subjects": [
      "Arts & Humanities",
      "Design",
      "Languages",
      "Sciences",
      "Social Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 0.6L – 1.6L / year (international category)",
    "summary": "Founded by Rabindranath Tagore in West Bengal, historically popular among Bangladeshi students pursuing fine arts, music, literature, and sciences.",
    "officialUrl": "https://www.visvabharati.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "presidency-university-kolkata",
    "name": "Presidency University, Kolkata",
    "shortName": "Presidency Univ",
    "country": "India",
    "city": "Kolkata",
    "state": "West Bengal",
    "type": "Public",
    "established": 1817,
    "accreditation": "State Public University / NAAC A",
    "subjects": [
      "Sciences",
      "Economics",
      "Arts & Humanities",
      "Social Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 0.5L – 1.5L / year (international category)",
    "summary": "Distinguished public liberal arts and sciences university in central Kolkata known for economics, physics, life sciences, and humanities.",
    "officialUrl": "https://www.presiuniv.ac.in/web/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "pondicherry-university",
    "name": "Pondicherry University",
    "shortName": "Pondicherry Univ",
    "country": "India",
    "city": "Puducherry",
    "state": "Puducherry",
    "type": "Public",
    "established": 1985,
    "accreditation": "Central University / NAAC A",
    "subjects": [
      "Business",
      "Computer Science",
      "Sciences",
      "Media",
      "Social Sciences"
    ],
    "levels": [
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.0L – 2.4L / year (foreign student category)",
    "summary": "Coastal central university offering postgraduate programs in management, marine sciences, computing, and international studies.",
    "officialUrl": "https://www.pondiuni.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "nit-tiruchirappalli",
    "name": "National Institute of Technology Tiruchirappalli",
    "shortName": "NIT Trichy",
    "country": "India",
    "city": "Tiruchirappalli",
    "state": "Tamil Nadu",
    "type": "Public",
    "established": 1964,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Architecture",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.2L – 6.5L / year (DASA / SII / ICCR)",
    "summary": "Top-ranked National Institute of Technology admitting international undergraduates through DASA and Study in India engineering seats.",
    "officialUrl": "https://www.nitt.edu/home/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "nit-karnataka-surathkal",
    "name": "National Institute of Technology Karnataka, Surathkal",
    "shortName": "NITK Surathkal",
    "country": "India",
    "city": "Mangaluru",
    "state": "Karnataka",
    "type": "Public",
    "established": 1960,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Data Science",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.2L – 6.5L / year (DASA / ICCR)",
    "summary": "Coastal public engineering institute in Karnataka recognized for computer science, mechanical, and marine engineering with strong global placements.",
    "officialUrl": "https://www.nitk.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "nit-warangal",
    "name": "National Institute of Technology Warangal",
    "shortName": "NIT Warangal",
    "country": "India",
    "city": "Warangal",
    "state": "Telangana",
    "type": "Public",
    "established": 1959,
    "accreditation": "Institute of National Importance",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Sciences",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.2L – 6.5L / year (DASA / SII / ICCR)",
    "summary": "India's first Regional Engineering College (now NIT), offering highly regarded BTech, MTech, and MCA programs to international applicants.",
    "officialUrl": "https://www.nitw.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "iiit-hyderabad",
    "name": "International Institute of Information Technology Hyderabad",
    "shortName": "IIIT Hyderabad",
    "country": "India",
    "city": "Hyderabad",
    "state": "Telangana",
    "type": "Private",
    "established": 1998,
    "accreditation": "Deemed University / NAAC A++",
    "subjects": [
      "Computer Science",
      "Data Science",
      "Engineering"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 4.5L – 8.0L / year (DASA / international entry)",
    "summary": "Research-led computing university in Hyderabad renowned globally for AI, machine learning, robotics, and competitive programming excellence.",
    "officialUrl": "https://www.iiit.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "vellore-institute-of-technology",
    "name": "Vellore Institute of Technology",
    "shortName": "VIT Vellore",
    "country": "India",
    "city": "Vellore",
    "state": "Tamil Nadu",
    "type": "Private",
    "established": 1984,
    "accreditation": "Institution of Eminence / NAAC A++",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Design",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.5L – 6.5L / year (international category)",
    "summary": "One of India's most popular private engineering universities for Bangladeshi students, featuring a flexible credit system and large international office.",
    "officialUrl": "https://vit.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "manipal-academy-of-higher-education",
    "name": "Manipal Academy of Higher Education",
    "shortName": "MAHE Manipal",
    "country": "India",
    "city": "Manipal",
    "state": "Karnataka",
    "type": "Private",
    "established": 1953,
    "accreditation": "Institution of Eminence / NAAC A++",
    "subjects": [
      "Health Sciences",
      "Engineering",
      "Computer Science",
      "Business",
      "Media",
      "Hospitality"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 4.0L – 12.0L / year (program-dependent)",
    "summary": "Integrated university town in coastal Karnataka celebrated for medicine, allied health, engineering, communication, and hospitality programs.",
    "officialUrl": "https://www.manipal.edu/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "birla-institute-of-technology-and-science-pilani",
    "name": "Birla Institute of Technology and Science, Pilani",
    "shortName": "BITS Pilani",
    "country": "India",
    "city": "Pilani",
    "state": "Rajasthan",
    "type": "Private",
    "established": 1964,
    "accreditation": "Institution of Eminence / NAAC A",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Sciences",
      "Economics"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 5.5L – 9.0L / year (ISA / SAT international route)",
    "summary": "Prestigious private STEM institution accepting international students via SAT scores through its International Students Admissions scheme.",
    "officialUrl": "https://www.bits-pilani.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "amrita-vishwa-vidyapeetham",
    "name": "Amrita Vishwa Vidyapeetham",
    "shortName": "Amrita",
    "country": "India",
    "city": "Coimbatore",
    "state": "Tamil Nadu",
    "type": "Private",
    "established": 1994,
    "accreditation": "Deemed University / NAAC A++",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Health Sciences",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.0L – 6.0L / year (international tuition)",
    "summary": "Multi-campus research university known for strong NIRF rankings, cybersecurity, biotechnology, and structured international student support.",
    "officialUrl": "https://www.amrita.edu/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "srm-institute-of-science-and-technology",
    "name": "SRM Institute of Science and Technology",
    "shortName": "SRM IST",
    "country": "India",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "type": "Private",
    "established": 1985,
    "accreditation": "Deemed University / NAAC A++",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Health Sciences",
      "Business",
      "Hospitality",
      "Law"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.2L – 6.5L / year (SAARC concessions available)",
    "summary": "Large private multi-faculty university near Chennai welcoming students from 60+ countries with dedicated SAARC tuition scholarships.",
    "officialUrl": "https://www.srmist.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "christ-university",
    "name": "CHRIST (Deemed to be University)",
    "shortName": "Christ Univ",
    "country": "India",
    "city": "Bengaluru",
    "state": "Karnataka",
    "type": "Private",
    "established": 1969,
    "accreditation": "Deemed University / NAAC A+",
    "subjects": [
      "Business",
      "Computer Science",
      "Law",
      "Media",
      "Psychology",
      "Social Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.2L – 4.5L / year (SAARC / international fee)",
    "summary": "Leading Bengaluru university prized by Bangladeshi undergraduates for BBA, finance, psychology, computer applications, and disciplined campus life.",
    "officialUrl": "https://christuniversity.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "symbiosis-international-university",
    "name": "Symbiosis International (Deemed University)",
    "shortName": "SIU Pune",
    "country": "India",
    "city": "Pune",
    "state": "Maharashtra",
    "type": "Private",
    "established": 1971,
    "accreditation": "Deemed University / NAAC A++",
    "subjects": [
      "Business",
      "Law",
      "Media",
      "Design",
      "Computer Science",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.5L – 7.5L / year (international admission route)",
    "summary": "Multi-campus Pune university hosting students from 85+ nations, well known for BBA/MBA, law, mass media, and design institutes.",
    "officialUrl": "https://www.siu.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "ashoka-university",
    "name": "Ashoka University",
    "shortName": "Ashoka",
    "country": "India",
    "city": "Sonipat",
    "state": "Haryana",
    "type": "Private",
    "established": 2014,
    "accreditation": "UGC Approved Private University",
    "subjects": [
      "Economics",
      "Computer Science",
      "Social Sciences",
      "Arts & Humanities",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "INR 9.5L – 11.5L / year (need-based aid available)",
    "summary": "Selective residential liberal arts and sciences university near New Delhi offering generous need-based financial aid including to South Asian applicants.",
    "officialUrl": "https://www.ashoka.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "op-jindal-global-university",
    "name": "O.P. Jindal Global University",
    "shortName": "JGU",
    "country": "India",
    "city": "Sonipat",
    "state": "Haryana",
    "type": "Private",
    "established": 2009,
    "accreditation": "Institution of Eminence / NAAC A",
    "subjects": [
      "Law",
      "Business",
      "International Relations",
      "Social Sciences",
      "Architecture"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 5.5L – 9.0L / year (merit scholarships available)",
    "summary": "Global research-focused private university near Delhi-NCR featuring India's top-ranked private law school and international affairs programs.",
    "officialUrl": "https://jgu.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "shiv-nadar-university",
    "name": "Shiv Nadar University, Delhi-NCR",
    "shortName": "SNU",
    "country": "India",
    "city": "Greater Noida",
    "state": "Uttar Pradesh",
    "type": "Private",
    "established": 2011,
    "accreditation": "Institution of Eminence / UGC",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Economics",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 4.5L – 7.5L / year (international scholarships)",
    "summary": "Multidisciplinary residential research university in Delhi-NCR emphasizing undergraduate research across engineering, management, and natural sciences.",
    "officialUrl": "https://snu.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "kiit-university",
    "name": "Kalinga Institute of Industrial Technology",
    "shortName": "KIIT",
    "country": "India",
    "city": "Bhubaneswar",
    "state": "Odisha",
    "type": "Private",
    "established": 1992,
    "accreditation": "Institution of Eminence / NAAC A++",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Health Sciences",
      "Law",
      "Media"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.8L – 5.5L / year (SAARC scholarship eligible)",
    "summary": "East India's leading private international hub in Bhubaneswar, hosting a substantial Bangladeshi cohort across engineering, biotech, and management.",
    "officialUrl": "https://kiit.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "amity-university-noida",
    "name": "Amity University Uttar Pradesh",
    "shortName": "Amity Noida",
    "country": "India",
    "city": "Noida",
    "state": "Uttar Pradesh",
    "type": "Private",
    "established": 2005,
    "accreditation": "UGC Approved / NAAC A+",
    "subjects": [
      "Business",
      "Engineering",
      "Computer Science",
      "Law",
      "Media",
      "Design",
      "Hospitality"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.0L – 6.0L / year (merit scholarships up to 100%)",
    "summary": "Major private university in the Delhi-NCR region offering over 300 career-oriented programs and structured international student admissions.",
    "officialUrl": "https://www.amity.edu/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "lovely-professional-university",
    "name": "Lovely Professional University",
    "shortName": "LPU",
    "country": "India",
    "city": "Phagwara",
    "state": "Punjab",
    "type": "Private",
    "established": 2005,
    "accreditation": "UGC Approved / NAAC A++",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Design",
      "Hospitality",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.2L – 4.5L / year (international scholarships)",
    "summary": "Expansive residential private campus in Punjab enrolling thousands of international students, including a large Bangladeshi student association.",
    "officialUrl": "https://www.lpu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "chandigarh-university",
    "name": "Chandigarh University",
    "shortName": "CU Mohali",
    "country": "India",
    "city": "Mohali",
    "state": "Punjab",
    "type": "Private",
    "established": 2012,
    "accreditation": "UGC Approved / NAAC A+",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Hospitality",
      "Media",
      "Design"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.2L – 4.8L / year (international merit aid)",
    "summary": "Fast-growing private university near Chandigarh offering international credit-transfer articulation pathways and dedicated SAARC student support.",
    "officialUrl": "https://www.cuchd.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "sharda-university",
    "name": "Sharda University",
    "shortName": "Sharda",
    "country": "India",
    "city": "Greater Noida",
    "state": "Uttar Pradesh",
    "type": "Private",
    "established": 2009,
    "accreditation": "UGC Approved / NAAC A+",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Health Sciences",
      "Business",
      "Law",
      "Design"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.2L – 5.0L / year (Bangladeshi scholarship tiers)",
    "summary": "Highly international private university in Greater Noida with a dedicated Bangladesh admission desk and broad undergraduate/postgraduate faculties.",
    "officialUrl": "https://www.sharda.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "thapar-institute",
    "name": "Thapar Institute of Engineering and Technology",
    "shortName": "TIET",
    "country": "India",
    "city": "Patiala",
    "state": "Punjab",
    "type": "Private",
    "established": 1956,
    "accreditation": "Deemed University / NAAC A+",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 4.2L – 6.5L / year (international category)",
    "summary": "Established private engineering institute in Punjab featuring dual-degree partnerships with international universities and strong placement records.",
    "officialUrl": "https://www.thapar.edu/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "svkm-nmims-mumbai",
    "name": "SVKM's NMIMS Deemed to be University",
    "shortName": "NMIMS",
    "country": "India",
    "city": "Mumbai",
    "state": "Maharashtra",
    "type": "Private",
    "established": 1981,
    "accreditation": "Deemed University / NAAC A+",
    "subjects": [
      "Business",
      "Engineering",
      "Computer Science",
      "Law",
      "Design",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.5L – 8.0L / year (program-dependent)",
    "summary": "Premier Mumbai-based deemed university widely known for management, finance, analytics, pharmacy, and engineering degrees.",
    "officialUrl": "https://www.nmims.edu/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "jain-university",
    "name": "JAIN (Deemed-to-be University)",
    "shortName": "JAIN Univ",
    "country": "India",
    "city": "Bengaluru",
    "state": "Karnataka",
    "type": "Private",
    "established": 1990,
    "accreditation": "Deemed University / NAAC A++",
    "subjects": [
      "Business",
      "Computer Science",
      "Engineering",
      "Design",
      "Media",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.2L – 4.8L / year (international fee structure)",
    "summary": "Bengaluru multi-campus private university popular among South Asian students for aviation management, commerce, AI, and entrepreneurship.",
    "officialUrl": "https://www.jainuniversity.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "pes-university",
    "name": "PES University",
    "shortName": "PESU",
    "country": "India",
    "city": "Bengaluru",
    "state": "Karnataka",
    "type": "Private",
    "established": 1972,
    "accreditation": "UGC Approved Private University",
    "subjects": [
      "Computer Science",
      "Engineering",
      "Design",
      "Business",
      "Law"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "INR 4.0L – 6.5L / year (international quota)",
    "summary": "Technology-focused private university situated in Bengaluru's IT corridor, recognized for computer science, electronics, and design programs.",
    "officialUrl": "https://pes.edu/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "bennett-university",
    "name": "Bennett University",
    "shortName": "Bennett",
    "country": "India",
    "city": "Greater Noida",
    "state": "Uttar Pradesh",
    "type": "Private",
    "established": 2016,
    "accreditation": "UGC Approved Private University",
    "subjects": [
      "Computer Science",
      "Engineering",
      "Business",
      "Media",
      "Law"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.5L – 5.8L / year (merit scholarships available)",
    "summary": "Times Group-backed residential private university in Greater Noida with modern labs in AI, media production, corporate law, and business.",
    "officialUrl": "https://www.bennett.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "upes-dehradun",
    "name": "UPES Dehradun",
    "shortName": "UPES",
    "country": "India",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "type": "Private",
    "established": 2003,
    "accreditation": "UGC Approved / NAAC A",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Design",
      "Law",
      "Business",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 3.2L – 6.0L / year (international scholarships)",
    "summary": "Scenic Dehradun private university known for specialized programs in energy, cloud computing, industrial design, and corporate law.",
    "officialUrl": "https://www.upes.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "chitkara-university",
    "name": "Chitkara University, Punjab",
    "shortName": "Chitkara",
    "country": "India",
    "city": "Rajpura",
    "state": "Punjab",
    "type": "Private",
    "established": 2010,
    "accreditation": "UGC Approved / NAAC A+",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Design",
      "Hospitality",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 2.2L – 4.2L / year (international category)",
    "summary": "Career-focused private university near Chandigarh featuring strong industry collaborations in software engineering, hospitality, and healthcare.",
    "officialUrl": "https://www.chitkara.edu.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "parul-university",
    "name": "Parul University",
    "shortName": "Parul",
    "country": "India",
    "city": "Vadodara",
    "state": "Gujarat",
    "type": "Private",
    "established": 2015,
    "accreditation": "UGC Approved / NAAC A++",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Health Sciences",
      "Business",
      "Design",
      "Law"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.8L – 4.0L / year (international scholarships)",
    "summary": "NAAC A++ private university in Gujarat hosting over 3,500 international students from 75+ countries with accessible tuition structures.",
    "officialUrl": "https://www.paruluniversity.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "adamas-university",
    "name": "Adamas University",
    "shortName": "Adamas",
    "country": "India",
    "city": "Kolkata",
    "state": "West Bengal",
    "type": "Private",
    "established": 2014,
    "accreditation": "UGC Approved Private University",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Law",
      "Media",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "INR 1.6L – 3.5L / year (SAARC tuition structure)",
    "summary": "Private residential university in Kolkata offering convenient proximity to Bangladesh alongside engineering, pharmacy, law, and media degrees.",
    "officialUrl": "https://adamasuniversity.ac.in/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-malaya",
    "name": "Universiti Malaya",
    "shortName": "UM",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Public",
    "established": 1905,
    "accreditation": "MOHE Research University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Health Sciences",
      "Law",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 14,000 – 28,000 / year (international UG/PG)",
    "summary": "Malaysia's oldest and highest-ranked public research university in Kuala Lumpur, offering globally recognized degrees at competitive public tuition.",
    "officialUrl": "https://www.um.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-putra-malaysia",
    "name": "Universiti Putra Malaysia",
    "shortName": "UPM",
    "country": "Malaysia",
    "city": "Serdang",
    "state": "Selangor",
    "type": "Public",
    "established": 1931,
    "accreditation": "MOHE Research University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Sciences",
      "Business",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 12,000 – 24,000 / year (international category)",
    "summary": "Leading public research university near Kuala Lumpur renowned for agriculture, biotechnology, engineering, economics, and computer science.",
    "officialUrl": "https://upm.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-kebangsaan-malaysia",
    "name": "Universiti Kebangsaan Malaysia",
    "shortName": "UKM",
    "country": "Malaysia",
    "city": "Bangi",
    "state": "Selangor",
    "type": "Public",
    "established": 1970,
    "accreditation": "MOHE Research University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Health Sciences",
      "Social Sciences",
      "Law"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 13,000 – 26,000 / year (international category)",
    "summary": "National University of Malaysia, a top-tier public research institution in Bangi offering English-taught international degree tracks.",
    "officialUrl": "https://www.ukm.my/portal/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-sains-malaysia",
    "name": "Universiti Sains Malaysia",
    "shortName": "USM",
    "country": "Malaysia",
    "city": "Gelugor",
    "state": "Penang",
    "type": "Public",
    "established": 1969,
    "accreditation": "APEX Research University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Sciences",
      "Health Sciences",
      "Business",
      "Architecture"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 12,000 – 24,000 / year (international category)",
    "summary": "Malaysia's sole APEX sustainability-focused public research university on Penang Island, highly regarded across sciences, pharmacy, and computing.",
    "officialUrl": "https://www.usm.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-teknologi-malaysia",
    "name": "Universiti Teknologi Malaysia",
    "shortName": "UTM",
    "country": "Malaysia",
    "city": "Skudai",
    "state": "Johor",
    "type": "Public",
    "established": 1904,
    "accreditation": "MOHE Research University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Architecture",
      "Data Science",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 13,000 – 24,000 / year (international category)",
    "summary": "Malaysia's premier public engineering and technology university with campuses in Johor Bahru and Kuala Lumpur—very popular with Bangladeshi STEM students.",
    "officialUrl": "https://www.utm.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-utara-malaysia",
    "name": "Universiti Utara Malaysia",
    "shortName": "UUM",
    "country": "Malaysia",
    "city": "Sintok",
    "state": "Kedah",
    "type": "Public",
    "established": 1984,
    "accreditation": "MOHE Public University / AACSB",
    "subjects": [
      "Business",
      "Economics",
      "Computer Science",
      "Law",
      "Hospitality",
      "Media"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 10,000 – 19,000 / year (international category)",
    "summary": "Specialized public management university holding AACSB and AMBA accreditations, recognized for accounting, finance, Islamic banking, and IT.",
    "officialUrl": "https://www.uum.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-malaysia-sabah",
    "name": "Universiti Malaysia Sabah",
    "shortName": "UMS",
    "country": "Malaysia",
    "city": "Kota Kinabalu",
    "state": "Sabah",
    "type": "Public",
    "established": 1994,
    "accreditation": "MOHE Public University / MQA",
    "subjects": [
      "Engineering",
      "Sciences",
      "Business",
      "Computer Science",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 10,000 – 20,000 / year (international category)",
    "summary": "Scenic coastal public university in Sabah offering accredited undergraduate and postgraduate degrees in marine science, engineering, and business.",
    "officialUrl": "https://www.ums.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-malaysia-sarawak",
    "name": "Universiti Malaysia Sarawak",
    "shortName": "UNIMAS",
    "country": "Malaysia",
    "city": "Kota Samarahan",
    "state": "Sarawak",
    "type": "Public",
    "established": 1992,
    "accreditation": "MOHE Public University / MQA",
    "subjects": [
      "Computer Science",
      "Engineering",
      "Business",
      "Design",
      "Health Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 10,000 – 20,000 / year (international category)",
    "summary": "Public comprehensive university in Sarawak noted for IT, cognitive sciences, creative technologies, and engineering programs.",
    "officialUrl": "https://www.unimas.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-malaysia-pahang-al-sultan-abdullah",
    "name": "Universiti Malaysia Pahang Al-Sultan Abdullah",
    "shortName": "UMPSA",
    "country": "Malaysia",
    "city": "Pekan",
    "state": "Pahang",
    "type": "Public",
    "established": 2002,
    "accreditation": "MOHE Technical University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Data Science",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 11,000 – 21,000 / year (international category)",
    "summary": "Public technical university specializing in chemical, mechanical, manufacturing, and software engineering with German dual-degree collaborations.",
    "officialUrl": "https://www.umpsa.edu.my/en",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-tun-hussein-onn-malaysia",
    "name": "Universiti Tun Hussein Onn Malaysia",
    "shortName": "UTHM",
    "country": "Malaysia",
    "city": "Batu Pahat",
    "state": "Johor",
    "type": "Public",
    "established": 1993,
    "accreditation": "MOHE Technical University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Architecture",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 11,000 – 20,000 / year (international category)",
    "summary": "Public technical university in Johor focusing on civil, electrical, aviation, and applied engineering with strong industry training.",
    "officialUrl": "https://www.uthm.edu.my/en/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-teknikal-malaysia-melaka",
    "name": "Universiti Teknikal Malaysia Melaka",
    "shortName": "UTeM",
    "country": "Malaysia",
    "city": "Durian Tunggal",
    "state": "Melaka",
    "type": "Public",
    "established": 2000,
    "accreditation": "MOHE Technical University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 11,000 – 19,000 / year (international category)",
    "summary": "Malaysia's first public technical university, emphasizing practice-oriented electronics, mechatronics, ICT, and technology management.",
    "officialUrl": "https://www.utem.edu.my/en/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-pendidikan-sultan-idris",
    "name": "Universiti Pendidikan Sultan Idris",
    "shortName": "UPSI",
    "country": "Malaysia",
    "city": "Tanjong Malim",
    "state": "Perak",
    "type": "Public",
    "established": 1922,
    "accreditation": "MOHE Public University / MQA",
    "subjects": [
      "Education",
      "Arts & Humanities",
      "Computer Science",
      "Sciences",
      "Business"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 9,500 – 18,000 / year (international category)",
    "summary": "Malaysia's historic public education and human-development university offering TESL, computing, sports science, and postgraduate research.",
    "officialUrl": "https://www.upsi.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-sultan-zainal-abidin",
    "name": "Universiti Sultan Zainal Abidin",
    "shortName": "UniSZA",
    "country": "Malaysia",
    "city": "Kuala Nerus",
    "state": "Terengganu",
    "type": "Public",
    "established": 1980,
    "accreditation": "MOHE Public University / MQA",
    "subjects": [
      "Business",
      "Law",
      "Computer Science",
      "Health Sciences",
      "Social Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 10,000 – 19,000 / year (international category)",
    "summary": "Public university in Terengganu offering affordable international undergraduate and postgraduate degrees in computing, business, and health sciences.",
    "officialUrl": "https://www.unisza.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-malaysia-kelantan",
    "name": "Universiti Malaysia Kelantan",
    "shortName": "UMK",
    "country": "Malaysia",
    "city": "Bachok",
    "state": "Kelantan",
    "type": "Public",
    "established": 2006,
    "accreditation": "MOHE Public University / MQA",
    "subjects": [
      "Business",
      "Design",
      "Architecture",
      "Hospitality",
      "Sciences"
    ],
    "levels": [
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 10,000 – 18,000 / year (international category)",
    "summary": "Entrepreneurship-focused public university offering commerce, creative technology, heritage architecture, and agribusiness degrees.",
    "officialUrl": "https://www.umk.edu.my/en/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "monash-university-malaysia",
    "name": "Monash University Malaysia",
    "shortName": "Monash MY",
    "country": "Malaysia",
    "city": "Subang Jaya",
    "state": "Selangor",
    "type": "International Branch",
    "established": 1998,
    "accreditation": "Australian Branch Campus / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Health Sciences",
      "Sciences",
      "Media"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 42,000 – 58,000 / year (Australian degree in MY)",
    "summary": "Group of Eight Australian university branch campus in Bandar Sunway awarding the same Monash degree at significantly lower cost than Melbourne.",
    "officialUrl": "https://www.monash.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "university-of-nottingham-malaysia",
    "name": "University of Nottingham Malaysia",
    "shortName": "UNM",
    "country": "Malaysia",
    "city": "Semenyih",
    "state": "Selangor",
    "type": "International Branch",
    "established": 2000,
    "accreditation": "UK Branch Campus / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Economics",
      "Sciences",
      "Media"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 40,000 – 54,000 / year (UK Russell Group degree)",
    "summary": "First British university full branch campus in Malaysia, offering UK Russell Group degrees and inter-campus transfer options to the UK.",
    "officialUrl": "https://www.nottingham.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "heriot-watt-university-malaysia",
    "name": "Heriot-Watt University Malaysia",
    "shortName": "HWUM",
    "country": "Malaysia",
    "city": "Putrajaya",
    "state": "Putrajaya",
    "type": "International Branch",
    "established": 2012,
    "accreditation": "UK Branch Campus / MQA",
    "subjects": [
      "Engineering",
      "Business",
      "Computer Science",
      "Data Science",
      "Architecture",
      "Psychology"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 36,000 – 52,000 / year (UK degree in Putrajaya)",
    "summary": "Lakeside UK branch campus in Putrajaya well known for actuarial science, engineering, finance, and flexible Go Global transfers to Edinburgh/Dubai.",
    "officialUrl": "https://www.hw.ac.uk/malaysia",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "university-of-southampton-malaysia",
    "name": "University of Southampton Malaysia",
    "shortName": "UoSM",
    "country": "Malaysia",
    "city": "Iskandar Puteri",
    "state": "Johor",
    "type": "International Branch",
    "established": 2012,
    "accreditation": "UK Branch Campus / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Economics"
    ],
    "levels": [
      "Foundation",
      "Undergraduate"
    ],
    "tuitionBand": "MYR 42,000 – 58,000 / year (UK Russell Group degree)",
    "summary": "Russell Group UK engineering and business campus in EduCity Johor offering split 2+2 UK degrees and full-degree Malaysia tracks.",
    "officialUrl": "https://www.southampton.ac.uk/my/index.page",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "university-of-reading-malaysia",
    "name": "University of Reading Malaysia",
    "shortName": "UoRM",
    "country": "Malaysia",
    "city": "Iskandar Puteri",
    "state": "Johor",
    "type": "International Branch",
    "established": 2013,
    "accreditation": "UK Branch Campus / MQA",
    "subjects": [
      "Business",
      "Law",
      "Architecture",
      "Psychology"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 36,000 – 48,000 / year (Henley Business School MY)",
    "summary": "British branch campus in EduCity Iskandar featuring triple-accredited Henley Business School degrees, law, real estate, and psychology.",
    "officialUrl": "https://www.reading.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "newcastle-university-medicine-malaysia",
    "name": "Newcastle University Medicine Malaysia",
    "shortName": "NUMed",
    "country": "Malaysia",
    "city": "Iskandar Puteri",
    "state": "Johor",
    "type": "International Branch",
    "established": 2009,
    "accreditation": "UK Medical Branch Campus / MMC & MQA",
    "subjects": [
      "Health Sciences",
      "Sciences"
    ],
    "levels": [
      "Foundation",
      "Undergraduate"
    ],
    "tuitionBand": "MYR 45,000 – 115,000 / year (UK MBBS & Biomedical)",
    "summary": "International branch of Newcastle University UK delivering UK-accredited MBBS and Biomedical Sciences programs in Johor.",
    "officialUrl": "https://www.ncl.ac.uk/numed/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "curtin-university-malaysia",
    "name": "Curtin University Malaysia",
    "shortName": "Curtin MY",
    "country": "Malaysia",
    "city": "Miri",
    "state": "Sarawak",
    "type": "International Branch",
    "established": 1999,
    "accreditation": "Australian Branch Campus / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Media",
      "Sciences"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 28,000 – 42,000 / year (Australian degree in MY)",
    "summary": "Curtin University's largest international campus located in Sarawak, offering identical Australian degrees in engineering, IT, and commerce.",
    "officialUrl": "https://curtin.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "swinburne-university-of-technology-sarawak",
    "name": "Swinburne University of Technology Sarawak Campus",
    "shortName": "Swinburne MY",
    "country": "Malaysia",
    "city": "Kuching",
    "state": "Sarawak",
    "type": "International Branch",
    "established": 2000,
    "accreditation": "Australian Branch Campus / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Design",
      "Media"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 28,000 – 42,000 / year (Australian degree in MY)",
    "summary": "Australian branch campus in Kuching known for engineering, software development, graphic design, and seamless transfers to Melbourne.",
    "officialUrl": "https://www.swinburne.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "xiamen-university-malaysia",
    "name": "Xiamen University Malaysia",
    "shortName": "XMUM",
    "country": "Malaysia",
    "city": "Sepang",
    "state": "Selangor",
    "type": "International Branch",
    "established": 2015,
    "accreditation": "International Branch Campus / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Media",
      "Sciences",
      "Data Science"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 24,000 – 32,000 / year (merit scholarships up to 100%)",
    "summary": "Purpose-built branch campus near KLIA offering English-taught engineering, AI, finance, and journalism degrees with competitive merit aid.",
    "officialUrl": "https://www.xmu.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "taylors-university",
    "name": "Taylor's University",
    "shortName": "Taylor's",
    "country": "Malaysia",
    "city": "Subang Jaya",
    "state": "Selangor",
    "type": "Private",
    "established": 1969,
    "accreditation": "Private University / MQA SETARA",
    "subjects": [
      "Hospitality",
      "Business",
      "Computer Science",
      "Engineering",
      "Architecture",
      "Design",
      "Media"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 32,000 – 48,000 / year (international category)",
    "summary": "Malaysia's top-ranked private university in Subang Jaya, globally recognized for hospitality management, architecture, business, and computing.",
    "officialUrl": "https://university.taylors.edu.my/en.html",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "sunway-university",
    "name": "Sunway University",
    "shortName": "Sunway",
    "country": "Malaysia",
    "city": "Subang Jaya",
    "state": "Selangor",
    "type": "Private",
    "established": 1987,
    "accreditation": "Private University / MQA SETARA",
    "subjects": [
      "Business",
      "Computer Science",
      "Hospitality",
      "Media",
      "Sciences",
      "Psychology"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 30,000 – 44,000 / year (Lancaster dual awards)",
    "summary": "Modern private university in integrated township Sunway City offering dual-award degrees with Lancaster University and Le Cordon Bleu.",
    "officialUrl": "https://sunwayuniversity.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "ucsi-university",
    "name": "UCSI University",
    "shortName": "UCSI",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 1986,
    "accreditation": "Private University / MQA SETARA",
    "subjects": [
      "Engineering",
      "Business",
      "Computer Science",
      "Architecture",
      "Hospitality",
      "Health Sciences",
      "Design"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 22,000 – 38,000 / year (merit scholarships available)",
    "summary": "High-ranking Kuala Lumpur private university popular with Bangladeshi students for Co-Op industry placements, engineering, business, and music.",
    "officialUrl": "https://www.ucsiuniversity.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "asia-pacific-university-malaysia",
    "name": "Asia Pacific University of Technology & Innovation",
    "shortName": "APU",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 1993,
    "accreditation": "Premier Digital Tech Institution / MQA",
    "subjects": [
      "Computer Science",
      "Data Science",
      "Engineering",
      "Business",
      "Design",
      "Media"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 26,000 – 36,000 / year (DMU UK dual awards)",
    "summary": "Premier tech-focused private university in Bukit Jalil hosting students from 130+ countries, renowned for cybersecurity, AI, and fintech.",
    "officialUrl": "https://www.apu.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-teknologi-petronas",
    "name": "Universiti Teknologi PETRONAS",
    "shortName": "UTP",
    "country": "Malaysia",
    "city": "Seri Iskandar",
    "state": "Perak",
    "type": "Private",
    "established": 1997,
    "accreditation": "Private Research University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Data Science",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 24,000 – 34,000 / year (international category)",
    "summary": "Leading private engineering research university backed by PETRONAS, noted for petroleum, chemical, civil, and computer engineering.",
    "officialUrl": "https://www.utp.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-tenaga-nasional",
    "name": "Universiti Tenaga Nasional",
    "shortName": "UNITEN",
    "country": "Malaysia",
    "city": "Kajang",
    "state": "Selangor",
    "type": "Private",
    "established": 1997,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Economics"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 18,000 – 28,000 / year (international category)",
    "summary": "Energy-sector-backed private university near Putrajaya offering accredited engineering, IT, and accounting degrees at moderate fees.",
    "officialUrl": "https://www.uniten.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "multimedia-university",
    "name": "Multimedia University",
    "shortName": "MMU",
    "country": "Malaysia",
    "city": "Cyberjaya",
    "state": "Selangor",
    "type": "Private",
    "established": 1996,
    "accreditation": "Premier Digital Tech Institution / MQA",
    "subjects": [
      "Computer Science",
      "Engineering",
      "Media",
      "Design",
      "Business",
      "Law"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 18,000 – 28,000 / year (international category)",
    "summary": "Malaysia's pioneering digital and ICT university in Cyberjaya and Melaka, well known for software engineering, animation, and telecommunications.",
    "officialUrl": "https://www.mmu.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-tunku-abdul-rahman",
    "name": "Universiti Tunku Abdul Rahman",
    "shortName": "UTAR",
    "country": "Malaysia",
    "city": "Kampar",
    "state": "Perak",
    "type": "Private",
    "established": 2002,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Media",
      "Health Sciences",
      "Architecture"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 14,000 – 24,000 / year (not-for-profit private)",
    "summary": "Not-for-profit private university with campuses in Sungai Long and Kampar, praised for rigorous academic standards and accessible tuition.",
    "officialUrl": "https://utar.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "inti-international-university",
    "name": "INTI International University",
    "shortName": "INTI",
    "country": "Malaysia",
    "city": "Nilai",
    "state": "Negeri Sembilan",
    "type": "Private",
    "established": 1986,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Business",
      "Computer Science",
      "Engineering",
      "Design",
      "Health Sciences",
      "Hospitality"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 22,000 – 34,000 / year (UK/US transfer options)",
    "summary": "Well-connected private university offering American Degree Transfer programs, UK partner degrees, and strong employer project collaborations.",
    "officialUrl": "https://newinti.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "management-and-science-university",
    "name": "Management and Science University",
    "shortName": "MSU",
    "country": "Malaysia",
    "city": "Shah Alam",
    "state": "Selangor",
    "type": "Private",
    "established": 2001,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Health Sciences",
      "Business",
      "Computer Science",
      "Hospitality",
      "Design",
      "Education"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 20,000 – 36,000 / year (international category)",
    "summary": "Applied private university in Shah Alam recognized for health sciences, pharmacy, hospitality, management, and strong graduate employability.",
    "officialUrl": "https://www.msu.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "imu-university",
    "name": "IMU University",
    "shortName": "IMU",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 1992,
    "accreditation": "Private Medical & Health University / MQA",
    "subjects": [
      "Health Sciences",
      "Sciences",
      "Psychology"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 34,000 – 115,000 / year (health & medical tracks)",
    "summary": "Malaysia's first private specialist healthcare university in Bukit Jalil offering medicine, dentistry, pharmacy, nutrition, and partner transfers.",
    "officialUrl": "https://imu.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "segi-university",
    "name": "SEGi University",
    "shortName": "SEGi",
    "country": "Malaysia",
    "city": "Kota Damansara",
    "state": "Selangor",
    "type": "Private",
    "established": 1977,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Business",
      "Computer Science",
      "Engineering",
      "Health Sciences",
      "Hospitality",
      "Education"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 18,000 – 34,000 / year (international category)",
    "summary": "Established private university in Kota Damansara welcoming large international cohorts with UK dual-award partnerships and diverse faculties.",
    "officialUrl": "https://www.segi.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "help-university",
    "name": "HELP University",
    "shortName": "HELP",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 1986,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Psychology",
      "Business",
      "Law",
      "Computer Science",
      "Media",
      "Economics"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 22,000 – 32,000 / year (international category)",
    "summary": "Kuala Lumpur private university distinguished for Southeast Asia's largest psychology faculty, business analytics, and UK law transfer tracks.",
    "officialUrl": "https://university.help.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "mahsa-university",
    "name": "MAHSA University",
    "shortName": "MAHSA",
    "country": "Malaysia",
    "city": "Jenjarom",
    "state": "Selangor",
    "type": "Private",
    "established": 2005,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Health Sciences",
      "Engineering",
      "Business",
      "Computer Science",
      "Hospitality"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 16,000 – 65,000 / year (program-dependent)",
    "summary": "Private university in Selangor with strong roots in allied health, nursing, pharmacy, and expanding engineering and business faculties.",
    "officialUrl": "https://mahsa.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-kuala-lumpur",
    "name": "Universiti Kuala Lumpur",
    "shortName": "UniKL",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 2002,
    "accreditation": "Private Technical University / MQA",
    "subjects": [
      "Engineering",
      "Computer Science",
      "Business",
      "Health Sciences",
      "Media"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 16,000 – 28,000 / year (international category)",
    "summary": "Multi-institute technical university in Kuala Lumpur specializing in aviation, marine, chemical, biomedical, and IT engineering.",
    "officialUrl": "https://www.unikl.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "uow-malaysia",
    "name": "University of Wollongong Malaysia",
    "shortName": "UOW Malaysia",
    "country": "Malaysia",
    "city": "Shah Alam",
    "state": "Selangor",
    "type": "Private",
    "established": 1983,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Computer Science",
      "Business",
      "Engineering",
      "Hospitality",
      "Media",
      "Design"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 22,000 – 34,000 / year (UOW global network)",
    "summary": "Part of the University of Wollongong Australia global network, known for game development, computing, culinary arts, and business.",
    "officialUrl": "https://www.uow.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "university-of-cyberjaya",
    "name": "University of Cyberjaya",
    "shortName": "UoC",
    "country": "Malaysia",
    "city": "Cyberjaya",
    "state": "Selangor",
    "type": "Private",
    "established": 2005,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Health Sciences",
      "Psychology",
      "Business",
      "Computer Science",
      "Design"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 18,000 – 55,000 / year (program-dependent)",
    "summary": "Private university in Malaysia's tech hub Cyberjaya recognized for healthcare sciences, psychology, and modern business/IT degrees.",
    "officialUrl": "https://www.cyberjaya.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "nilai-university",
    "name": "Nilai University",
    "shortName": "Nilai Univ",
    "country": "Malaysia",
    "city": "Nilai",
    "state": "Negeri Sembilan",
    "type": "Private",
    "established": 1997,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Business",
      "Computer Science",
      "Engineering",
      "Hospitality",
      "Health Sciences"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 16,000 – 26,000 / year (international category)",
    "summary": "Green campus private university near KLIA offering aircraft maintenance, hospitality, biotechnology, business, and computing programs.",
    "officialUrl": "https://www.nilai.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "city-university-malaysia",
    "name": "City University Malaysia",
    "shortName": "CityU MY",
    "country": "Malaysia",
    "city": "Petaling Jaya",
    "state": "Selangor",
    "type": "Private",
    "established": 1984,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Business",
      "Computer Science",
      "Architecture",
      "Design",
      "Hospitality",
      "Education"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 15,000 – 26,000 / year (international category)",
    "summary": "Urban private university in Petaling Jaya hosting diverse international cohorts across IT, architecture, fashion design, and MBA programs.",
    "officialUrl": "https://city.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "quest-international-university",
    "name": "Quest International University",
    "shortName": "QIU",
    "country": "Malaysia",
    "city": "Ipoh",
    "state": "Perak",
    "type": "Private",
    "established": 2008,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Business",
      "Computer Science",
      "Health Sciences",
      "Hospitality",
      "Media",
      "Sciences"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 15,000 – 26,000 / year (affordable Ipoh living)",
    "summary": "Private research-focused university in Ipoh offering English-medium programs in computing, business, biotech, and medicine with lower living costs.",
    "officialUrl": "https://qiu.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "tunku-abdul-rahman-umt",
    "name": "Tunku Abdul Rahman University of Management and Technology",
    "shortName": "TAR UMT",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 1969,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Business",
      "Computer Science",
      "Engineering",
      "Media",
      "Architecture",
      "Design"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 14,000 – 22,000 / year (not-for-profit private)",
    "summary": "Highly regarded Kuala Lumpur private university celebrated for professional accounting (ACCA), software engineering, and affordable fees.",
    "officialUrl": "https://www.tarc.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "asia-school-of-business",
    "name": "Asia School of Business",
    "shortName": "ASB",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 2015,
    "accreditation": "MOHE Accredited Business School",
    "subjects": [
      "Business",
      "Economics"
    ],
    "levels": [
      "Postgraduate"
    ],
    "tuitionBand": "MYR 85,000 – 145,000 / program (fellowships available)",
    "summary": "Graduate business school established by Bank Negara Malaysia in collaboration with MIT Sloan, focused on MBA and central banking leadership.",
    "officialUrl": "https://asb.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "universiti-tun-abdul-razak",
    "name": "Universiti Tun Abdul Razak",
    "shortName": "UNIRAZAK",
    "country": "Malaysia",
    "city": "Kuala Lumpur",
    "state": "Kuala Lumpur",
    "type": "Private",
    "established": 1997,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Business",
      "Economics",
      "Law",
      "Education"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 16,000 – 26,000 / year (Kuala Lumpur city campus)",
    "summary": "Boutique city-center Kuala Lumpur private university focusing on business, taxation, public policy, Islamic finance, and education.",
    "officialUrl": "https://unirazak.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "lincoln-university-college-malaysia",
    "name": "Lincoln University College",
    "shortName": "LUC",
    "country": "Malaysia",
    "city": "Petaling Jaya",
    "state": "Selangor",
    "type": "Private",
    "established": 2002,
    "accreditation": "Private University College / MQA",
    "subjects": [
      "Health Sciences",
      "Business",
      "Computer Science",
      "Engineering",
      "Hospitality"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate",
      "Doctorate"
    ],
    "tuitionBand": "MYR 14,000 – 26,000 / year (international category)",
    "summary": "Private university college in Petaling Jaya welcoming international students from South Asia across healthcare, IT, engineering, and MBA tracks.",
    "officialUrl": "https://www.lincoln.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "aimst-university",
    "name": "AIMST University",
    "shortName": "AIMST",
    "country": "Malaysia",
    "city": "Bedong",
    "state": "Kedah",
    "type": "Private",
    "established": 2001,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Health Sciences",
      "Engineering",
      "Computer Science",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 15,000 – 60,000 / year (program-dependent)",
    "summary": "Not-for-profit private university in Kedah recognized for biotechnology, pharmacy, dentistry, engineering, and business degrees.",
    "officialUrl": "https://aimst.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "manipal-university-college-malaysia",
    "name": "Manipal University College Malaysia",
    "shortName": "MUCM",
    "country": "Malaysia",
    "city": "Bukit Baru",
    "state": "Melaka",
    "type": "Private",
    "established": 1997,
    "accreditation": "Private University College / MQA & MMC",
    "subjects": [
      "Health Sciences",
      "Business",
      "Sciences"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 22,000 – 95,000 / year (medical & allied health)",
    "summary": "Melaka-based university college rooted in the Manipal healthcare tradition, offering accredited medical, dental, and occupational therapy degrees.",
    "officialUrl": "https://manipal.edu.my/",
    "lastVerified": "2026-12-30"
  },
  {
    "slug": "raffles-university-malaysia",
    "name": "Raffles University",
    "shortName": "Raffles MY",
    "country": "Malaysia",
    "city": "Johor Bahru",
    "state": "Johor",
    "type": "Private",
    "established": 2011,
    "accreditation": "Private University / MQA",
    "subjects": [
      "Design",
      "Business",
      "Computer Science",
      "Psychology",
      "Media"
    ],
    "levels": [
      "Foundation",
      "Undergraduate",
      "Postgraduate"
    ],
    "tuitionBand": "MYR 20,000 – 32,000 / year (studio-led design & business)",
    "summary": "Industry-driven private university in Johor Bahru specializing in fashion, interior, graphic design, AI, psychology, and supply-chain management.",
    "officialUrl": "https://raffles-university.edu.my/",
    "lastVerified": "2026-12-30"
  }
];
