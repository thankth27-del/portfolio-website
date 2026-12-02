/*
 * แก้ไขข้อมูลเว็บไซต์ได้จากไฟล์นี้ไฟล์เดียว
 *
 * - ช่องที่ลงท้ายด้วย En คือข้อความภาษาอังกฤษ (แสดงเมื่อกดปุ่ม EN)
 *   ถ้าเว้นว่างหรือไม่ใส่ เว็บไซต์จะแสดงข้อความภาษาไทยแทน
 * - รูปภาพให้วางใน assets/images/ แล้วใส่เส้นทางแบบตัวอย่าง
 * - ช่องที่ว่าง ("") จะถูกซ่อนบนหน้าเว็บโดยอัตโนมัติ
 * - อย่าใส่ข้อมูลส่วนตัวที่ไม่ต้องการเผยแพร่บนอินเทอร์เน็ต
 */
window.portfolioData = {
  name: "ประภัสพงษ์ ศรีกำพล",
  nameEn: "Prapatpong Srikampol",
  nickname: "แต็งค์ (Thank)",
  nicknameEn: "Thank",
  portrait: "assets/images/profile/portrait.jpg",
  birthDate: "16 มิถุนายน",
  birthDateEn: "16 June",
  role: "นักศึกษาเทคโนโลยีสารสนเทศ",
  roleEn: "Information Technology Student",
  // ข้อความที่พิมพ์สลับไปมาในหน้าแรก (แก้หรือเพิ่มได้)
  taglines: ["นักศึกษาเทคโนโลยีสารสนเทศ", "ชอบเขียนโปรแกรมและทำเกม", "สนใจ IoT และอิเล็กทรอนิกส์"],
  taglinesEn: ["Information Technology Student", "Loves coding & making games", "Into IoT & electronics"],
  introduction: "นักศึกษาสาขาเทคโนโลยีสารสนเทศ สนใจการพัฒนาซอฟต์แวร์ IoT และอิเล็กทรอนิกส์ ชอบเรียนรู้ผ่านการลงมือทำและพัฒนาโครงงานของตนเอง",
  introductionEn: "An Information Technology student interested in software development, IoT and electronics. I enjoy learning by doing and building my own projects.",

  about: {
    introduction: "ผมเป็นนักศึกษาระดับประกาศนียบัตรวิชาชีพ ชั้นปีที่ 2 สาขาเทคโนโลยีสารสนเทศ มีความสนใจด้านคอมพิวเตอร์ เทคโนโลยี และการพัฒนาสิ่งใหม่ ๆ ชอบเรียนรู้ผ่านการลงมือทำและทดลองสร้างผลงานด้วยตนเอง",
    introductionEn: "I am a second-year Vocational Certificate student in Information Technology. I am interested in computers, technology and building new things, and I enjoy learning through hands-on practice.",
    interests: "ผมสนใจด้านเทคโนโลยีสารสนเทศ การเขียนโปรแกรม การพัฒนาเว็บไซต์ ระบบเครือข่ายคอมพิวเตอร์ รวมถึงเทคโนโลยี IoT อิเล็กทรอนิกส์ และระบบสมองกลฝังตัว",
    interestsEn: "Information technology, programming, web development and computer networks, as well as IoT, electronics and embedded systems — especially how hardware and software work together.",
    studyGoal: "ผมต้องการพัฒนาความรู้และทักษะด้านเทคโนโลยีให้มากขึ้น ทั้งด้านการเขียนโปรแกรม การออกแบบระบบ และการทำงานกับอุปกรณ์อิเล็กทรอนิกส์ พร้อมเรียนรู้จากการทำโครงงานและประสบการณ์จริง",
    studyGoalEn: "To deepen my skills in programming, system design and working with electronic devices, and to learn through projects and real experience.",
    futureGoal: "ผมตั้งใจศึกษาต่อในระดับที่สูงขึ้นในสาขาที่เกี่ยวข้องกับเทคโนโลยีสารสนเทศหรือวิศวกรรม เพื่อนำความรู้ไปต่อยอดในการทำงานด้านเทคโนโลยีและการพัฒนานวัตกรรม",
    futureGoalEn: "To continue my studies in information technology or engineering, and build on that knowledge in technology, software development and innovation."
  },

  education: {
    institution: "วิทยาลัยเทคโนโลยีสยามบริหารธุรกิจ สะพานใหม่",
    institutionEn: "Siam Business Administration Technological College, Saphan Mai",
    level: "ปวช. ชั้นปีที่ 2",
    levelEn: "Vocational Certificate, Year 2",
    field: "สาขาเทคโนโลยีสารสนเทศ (Information Technology)",
    fieldEn: "Information Technology (IT)",
    year: "2569",
    yearEn: "2026",
    gpa: "3.93",
    gradeImage: "assets/images/activities/ผลการเรียน.png"
  },

  skills: [
    { category: "ด้านเทคโนโลยีสารสนเทศ", categoryEn: "Information Technology", items: [
      { title: "การเขียนโปรแกรม", titleEn: "Programming", description: "เขียนโปรแกรมด้วย Python, C# และ Dart ใช้ตัวแปร เงื่อนไข ฟังก์ชัน และโครงสร้างโปรแกรมได้", descriptionEn: "Programming in Python, C# and Dart, including variables, conditions, functions and program structure.", tags: ["Python", "C#", "Dart"] },
      { title: "การพัฒนาเว็บไซต์", titleEn: "Web development", description: "ออกแบบหน้าเว็บด้วย HTML, CSS และ JavaScript และเคยทำเว็บแอปฝั่งเซิร์ฟเวอร์ด้วย Node.js และ Express", descriptionEn: "Webpage design with HTML, CSS and JavaScript, plus server-side web apps with Node.js and Express.", tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express"] },
      { title: "การพัฒนาซอฟต์แวร์", titleEn: "Software development", description: "พัฒนาเว็บแอปพลิเคชันด้วย C# และ ASP.NET Core MVC และพัฒนาเกมมือถือด้วย Flutter", descriptionEn: "Built web applications with C# and ASP.NET Core MVC, and a mobile game with Flutter.", tags: ["ASP.NET Core", "Flutter"] },
      { title: "การจัดการฐานข้อมูล", titleEn: "Databases", description: "ออกแบบตารางและใช้ฐานข้อมูล SQLite ด้วย SQL ในโปรเจกต์เว็บแอปจริง", descriptionEn: "Designing tables and using SQLite with SQL in real web app projects.", tags: ["SQLite", "SQL"] },
      { title: "ระบบเครือข่ายคอมพิวเตอร์", titleEn: "Computer networks", description: "มีความรู้พื้นฐานเกี่ยวกับ IP Address, DHCP, DNS และการกำหนดค่าเครือข่าย", descriptionEn: "Basic IP addressing, DHCP, DNS and network configuration.", tags: ["DHCP", "DNS"] },
      { title: "ระบบปฏิบัติการ", titleEn: "Operating systems", description: "มีประสบการณ์ใช้งาน Windows 11 และ Ubuntu Linux", descriptionEn: "Hands-on with Windows 11 and Ubuntu Linux.", tags: ["Windows", "Linux"] },
      { title: "การดูแลเซิร์ฟเวอร์", titleEn: "Server administration", description: "เคยทดลองตั้งค่า Windows Server ในด้าน DHCP, DNS และ RRAS", descriptionEn: "Configured DHCP, DNS and RRAS on Windows Server.", tags: ["Windows Server"] }
    ] },
    { category: "ด้านวิศวกรรมและอิเล็กทรอนิกส์", categoryEn: "Engineering & Electronics", items: [
      { title: "Internet of Things (IoT)", titleEn: "Internet of Things (IoT)", description: "ศึกษาการสร้างระบบอัจฉริยะที่เชื่อมต่อกับเซนเซอร์และไมโครคอนโทรลเลอร์", descriptionEn: "Learning to build connected systems with sensors and microcontrollers." },
      { title: "อิเล็กทรอนิกส์", titleEn: "Electronics", description: "ศึกษาอุปกรณ์อิเล็กทรอนิกส์และการทำงานของวงจรพื้นฐาน", descriptionEn: "Electronic components and how basic circuits work." },
      { title: "ระบบสมองกลฝังตัว", titleEn: "Embedded systems", description: "ศึกษาการเขียนโปรแกรมควบคุมอุปกรณ์ผ่านไมโครคอนโทรลเลอร์", descriptionEn: "Programming microcontrollers to control devices." },
      { title: "ไมโครคอนโทรลเลอร์", titleEn: "Microcontrollers", description: "มีประสบการณ์ทดลองใช้งาน Arduino UNO ผ่าน Tinkercad", descriptionEn: "Experimented with Arduino UNO in Tinkercad.", tags: ["Arduino", "Tinkercad"] },
      { title: "เซนเซอร์", titleEn: "Sensors", description: "ศึกษาการใช้งานเซนเซอร์วัดแรงกดและเซนเซอร์วัดอุณหภูมิ", descriptionEn: "Working with force and temperature sensors." },
      { title: "การบัดกรี (Soldering)", titleEn: "Soldering", description: "บัดกรีและเชื่อมต่ออุปกรณ์อิเล็กทรอนิกส์บนแผงวงจร รวมถึงงานประกอบวงจรเบื้องต้น", descriptionEn: "Soldering components onto circuit boards and basic circuit assembly." }
    ] }
  ],

  /*
   * เพิ่มผลงานโดยคัดลอกบรรทัดนี้ไปต่อท้ายรายการ แล้วแก้ข้อความและรูป
   * { category: "software", title: "ชื่อผลงาน", titleEn: "", description: "รายละเอียด", descriptionEn: "", image: "assets/images/projects/ชื่อรูป.jpg", tag: "", link: "", repo: "" },
   * category  ประเภท: "software" (ซอฟต์แวร์และเกม), "hardware" (ฮาร์ดแวร์และ IoT), "activity" (กิจกรรม)
   * image (ไม่บังคับ) ถ้าไม่มีรูป เว็บจะสร้างภาพปกจากชื่อผลงานให้
   * link  (ไม่บังคับ) ลิงก์เปิดดู/ทดลองใช้ผลงาน
   * repo  (ไม่บังคับ) ลิงก์ซอร์สโค้ดบน GitHub
   * featured: true  แสดงเป็นผลงานเด่นแบบการ์ดใหญ่
   */
  projects: [
    {
      featured: true,
      category: "software",
      title: "AQUA FARM — From Farm to Food",
      titleEn: "AQUA FARM — From Farm to Food",
      description: "เกมมือถือจำลองฟาร์มปลา เลี้ยงปลา ทำอาหาร ถนอมอาหาร และเตรียมเสบียงให้รอดจากน้ำท่วม ภัยแล้ง น้ำเสีย และอากาศร้อนจัด เล่นเป็นรายวัน มีระบบเซฟ 3 ช่อง เล่นบนเว็บได้ทันทีและติดตั้งลงหน้าจอมือถือแบบ PWA",
      descriptionEn: "A mobile fish-farming simulation game: raise fish, cook and preserve food, and stock up supplies to survive floods, droughts, polluted water and heatwaves. Day-by-day turns, three save slots, playable in the browser and installable on phones as a PWA.",
      image: "assets/images/projects/aqua-farm.jpg",
      tag: "Flutter · Dart · PWA",
      link: "https://thankth27-del.github.io/Aqua-Farm/",
      repo: "https://github.com/thankth27-del/Aqua-Farm"
    },
    {
      category: "software",
      title: "I-HAVE-GAME — เว็บช่วยเลือกเกม",
      titleEn: "I-HAVE-GAME — game discovery website",
      description: "เว็บแอปสำหรับค้นหาและเลือกเกม มีระบบสมาชิก คลังเกมส่วนตัว (อยากเล่น / รอเล่น / เล่นจบ) แบบทดสอบช่วยเลือกเกม สุ่มเกม เปรียบเทียบเกม ปฏิทินวันวางจำหน่าย และหน้าผู้ดูแลระบบ",
      descriptionEn: "A web app for finding and choosing games: user accounts, a personal library (wishlist / backlog / played), a game-matching quiz, random picks, game comparison, a release calendar and an admin area.",
      image: "",
      tag: "ASP.NET Core MVC · C# · SQLite",
      link: "",
      repo: "https://github.com/thankth27-del/I-HAVE-GAME"
    },
    {
      category: "software",
      title: "GYM ROBLOX — ระบบจัดการยิม",
      titleEn: "GYM ROBLOX — gym management system",
      description: "เว็บแอประบบจัดการข้อมูลยิมธีมเกม ดูและเพิ่มข้อมูลสมาชิก เทรนเนอร์ และคลาส แดชบอร์ดแสดงข้อมูลจากฐานข้อมูล SQLite ที่ออกแบบไว้ 11 ตาราง",
      descriptionEn: "A game-themed gym management web app: view and add members, trainers and classes, with a dashboard reading live counts from an 11-table SQLite database.",
      image: "assets/images/projects/gym-roblox.jpg",
      tag: "Node.js · Express · EJS · SQLite",
      link: "",
      repo: "https://github.com/thankth27-del/GYM-ROBLOX"
    },
    { category: "hardware", title: "ต้นแบบวงจรอิเล็กทรอนิกส์และไมโครคอนโทรลเลอร์", titleEn: "Electronics & microcontroller prototype", description: "ทดลองต่อวงจร จอ LCD และไมโครคอนโทรลเลอร์บนเบรดบอร์ด", descriptionEn: "Wiring an LCD and a microcontroller on a breadboard.", image: "assets/images/projects/ต้นแบบวงจรอิเล็กทรอนิกส์.jpg", tag: "Arduino · IoT" },
    { category: "hardware", title: "เขียนโปรแกรมควบคุมโดรน", titleEn: "Programming a drone", description: "ใช้คอมพิวเตอร์เขียนโปรแกรมทำงานร่วมกับอุปกรณ์โดรน", descriptionEn: "Writing code on a laptop to work with a drone.", image: "assets/images/activities/กิจกรรมเขียนโปรแกรม1.jpg", tag: "Python · Drone" },
    { category: "hardware", title: "ประกอบคอมพิวเตอร์เพื่อบริจาค", titleEn: "Refurbishing computers for donation", description: "จัดเตรียมและประกอบคอมพิวเตอร์สำหรับนำไปบริจาค", descriptionEn: "Preparing and assembling computers to donate.", image: "assets/images/projects/คอมพิวเตอร์เพื่อบริจาค.jpg", tag: "Hardware" },
    { category: "hardware", title: "งานในห้องปฏิบัติการคอมพิวเตอร์", titleEn: "Computer lab work", description: "ดูแลและจัดการอุปกรณ์คอมพิวเตอร์ในห้องปฏิบัติการ", descriptionEn: "Maintaining computer equipment in the lab.", image: "assets/images/activities/ห้องปฏิบัติการ.jpg", tag: "Hardware" },
    { category: "hardware", title: "ติดตั้งอุปกรณ์ในห้องเรียน", titleEn: "Installing classroom equipment", description: "ติดตั้งอุปกรณ์และเดินสายบนเพดานภายในห้องเรียน", descriptionEn: "Installing equipment and running cables in a classroom ceiling.", image: "assets/images/activities/ติดตั้งอุปกรณ์.jpg", tag: "Network" },
    { category: "activity", title: "อบรม Smart Drone GUI with Python & Tkinter", titleEn: "Smart Drone GUI with Python & Tkinter workshop", description: "เข้าร่วมอบรมเสริมสร้างการเรียนรู้แก่นักประดิษฐ์รุ่นเยาว์", descriptionEn: "Took part in a young inventors' learning workshop.", image: "assets/images/activities/กิจกรรมอบรมโดรน.jpg", tag: "Workshop" }
  ],

  certificates: [
    { title: "การอบรม Smart Drone GUI with Python", titleEn: "Smart Drone GUI with Python training", description: "กิจกรรมเสริมสร้างการเรียนรู้และประดิษฐ์นวัตกรรม วันที่ 10 กันยายน 2569", descriptionEn: "Learning and innovation workshop, 10 September 2026.", image: "assets/images/certificates/อบรมสมาร์ตโฟนและไพทอน.jpg" },
    { title: "การแข่งขันฝีมือแรงงานแห่งชาติ ครั้งที่ 31 ระดับภาค", titleEn: "31st National Skill Competition — Regional Round", description: "เข้าร่วมการแข่งขัน กลุ่มจังหวัดภาคเหนือ สาขาเทคโนโลยีเว็บ", descriptionEn: "Northern provinces group, Web Technology category.", image: "assets/images/certificates/แข่งขันทักษะแรงงาน.jpg" }
  ],

  // กิจกรรมเพิ่มเติม (ไม่มีรูปก็ได้) ถ้าเว้นว่าง ส่วนนี้จะถูกซ่อน
  // ตัวอย่าง: { title: "ชื่อกิจกรรม", titleEn: "", description: "รายละเอียด", descriptionEn: "" }
  activities: [],

  contacts: {
    email: "thankth27@gmail.com",
    schoolEmail: "prapatpong.srik@sbac.ac.th",
    github: "https://github.com/thankth27-del",
    facebook: "https://www.facebook.com/share/1TPmwYET2f/?mibextid=wwXIfr",
    location: "",
    locationEn: ""
  }
};
