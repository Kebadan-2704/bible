export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: "Campus & Convocations" | "Seminars & Sanctuary" | "Published Theological Works";
  aspect: "landscape" | "portrait";
}

export const universityGalleryItems: GalleryPhoto[] = [
  {
    id: "trinity-campus-exterior",
    src: "/images/trinity-campus.jpg",
    title: "University of Trinity International Campus Sanctuary",
    caption: "Sunlit collegiate stone architecture and quad entrance of University of Trinity International.",
    category: "Campus & Convocations",
    aspect: "landscape",
  },
  {
    id: "convocation-auditorium-hall",
    src: "/images/gallery/convocation-auditorium.jpg",
    title: "Convocation Assembly & Address",
    caption: "Clergy, graduates, and scholars gathered under the University of Trinity International assembly banner.",
    category: "Campus & Convocations",
    aspect: "landscape",
  },
  {
    id: "convocation-clergy-address",
    src: "/images/gallery/convocation-clergy.jpg",
    title: "Solemn Convocation & Academic Procession",
    caption: "Senior ecclesiastical leaders and doctoral honourees addressing the congregation.",
    category: "Campus & Convocations",
    aspect: "landscape",
  },
  {
    id: "convocation-certificates-presentation",
    src: "/images/gallery/convocation-certificates.jpg",
    title: "Presentation of Degrees & Ministerial Certificates",
    caption: "Conferral of theological credentials and pastoral recognition awards to graduating ministers.",
    category: "Campus & Convocations",
    aspect: "landscape",
  },
  {
    id: "convocation-synod-gathering",
    src: "/images/gallery/convocation-synod.jpg",
    title: "International Christian Convocation Assembly",
    caption: "Executive leaders and ordained graduates seated together following formal commissioning.",
    category: "Campus & Convocations",
    aspect: "landscape",
  },
  {
    id: "convocation-fellowship-group",
    src: "/images/gallery/convocation-fellowship.jpg",
    title: "Council & Graduating Class Fellowship",
    caption: "Annual convocation gathering bringing together presbyters, faculty, and degree recipients.",
    category: "Campus & Convocations",
    aspect: "landscape",
  },
  {
    id: "seminar-teaching-hall",
    src: "/images/gallery/seminar-teaching.jpg",
    title: "Modular Theological Instruction",
    caption: "Interactive biblical exposition and pastoral training session in the lecture hall.",
    category: "Seminars & Sanctuary",
    aspect: "landscape",
  },
  {
    id: "seminar-classroom-study",
    src: "/images/gallery/seminar-classroom.jpg",
    title: "Scriptural Studies & Cohort Seminar",
    caption: "Students and instructors engaging scripture commentary and ministry praxis together.",
    category: "Seminars & Sanctuary",
    aspect: "landscape",
  },
  {
    id: "sanctuary-chapel-interior",
    src: "/images/gallery/sanctuary-chapel.jpg",
    title: "Sanctuary Chapel & Devotional Nave",
    caption: "Dedicated house of prayer, morning chapel devotion, and ministerial ordination liturgy.",
    category: "Seminars & Sanctuary",
    aspect: "landscape",
  },
  {
    id: "theological-library-collection",
    src: "/images/gallery/theology-library.jpg",
    title: "Theological Reference Library",
    caption: "Structured shelves housing biblical commentaries, church history volumes, and lexical aids.",
    category: "Seminars & Sanctuary",
    aspect: "landscape",
  },
  {
    id: "book-christian-theology",
    src: "/images/gallery/book-christian-theology.jpg",
    title: "Christian Theology I & History of Pentecost",
    caption: "Authored by Founder & Chairman Dr. S. Sundarabharathi (M.A., M.Th., M.I.C.A., D.D., Ph.D.).",
    category: "Published Theological Works",
    aspect: "portrait",
  },
  {
    id: "book-world-religions",
    src: "/images/gallery/book-world-religions.jpg",
    title: "Christianity and Other World Religions",
    caption: "Comparative religion volume authored by Dr. S. Sundarabharathi.",
    category: "Published Theological Works",
    aspect: "portrait",
  },
  {
    id: "book-christianity-india",
    src: "/images/gallery/book-christianity-india.jpg",
    title: "Christianity in Indian History",
    caption: "Historical research monograph by Dr. S. Sundarabharathi examining the church in India.",
    category: "Published Theological Works",
    aspect: "portrait",
  },
  {
    id: "book-paul-epistles",
    src: "/images/gallery/book-paul-epistles.jpg",
    title: "Paul, Pauline & General Epistles",
    caption: "New Testament epistolary commentary volume by Dr. S. Sundarabharathi.",
    category: "Published Theological Works",
    aspect: "portrait",
  },
  {
    id: "book-testaments",
    src: "/images/gallery/book-testaments.jpg",
    title: "Between the Testaments & Christian Doctrines",
    caption: "Intertestamental and doctrinal textbook authored by Dr. S. Sundarabharathi.",
    category: "Published Theological Works",
    aspect: "portrait",
  },
];
