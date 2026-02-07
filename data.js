// Guestbook messages data (Ucapan)
// Gantikan array ini dengan ucapan sebenar dari tetamu anda
const guestbookMessages = [
    {
        name: "Cik suriati",
        message: "Selamat pengantin baru buat aneesa dan pasangan semoga sentiasa dalam rahmat NYA bahagia dunia akhirat"
    },
    {
        name: "Yunus of PTK",
        message: "All the best Aneesa andmy prayers to you and hubby. Ameen"
    },
    {
        name: "Boy (Yusri anak Pak Uda)",
        message: "Congratulations to the newly weds. Sorry I won't be able to make it. Wishing you both the world of happiness. #tilljannah All the best x"
    },
    {
        name: "Kak Ina and family",
        message: "Congratulations Aneesa and Habbil. May Allah bless you both til jannah"
    },
    {
        name: "Lewis",
        message: "Congratulations Aneesa and Habbil! Wishing you both lovely as always"
    },
    {
        name: "Syamira Sensei",
        message: "Tahniah Aneesa san dan pasangan!🎊🎊Semoga perkahwinan yg bakal dibina berkekalan hingga jannah dan semoga menjadi keluarga yg sakinah mawaddah warrahmah🤲🤲Aamiin❤️"
    },
    {
        name: "Sandra",
        message: "Congratulations on your big day! Wishing both of u a lifetime of love, laughter and beautiful memories together..."
    },
    {
        name: "ファイザル",
        message: "ご結婚おめでとうございます。。。 お二人の人生最良の門出を心からお喜び申し上げます。。。 末永いお幸せをお祈り申し上げます。。。"
    },
    {
        name: "ET PTK",
        message: "Congratulations! Wishing you both a beautiful life ahead on this amazing new journey together."
    },
    {
        name: "Pat",
        message: "Waited for this day to come and at last it's here! Congratations Aneesa and Bill. May you have a great life togather and looking forward to Little Bill or Aneesa 🫣"
    },
    {
        name: "Suraya & Keluaraga",
        message: "WSelamat Pengantin Baru Habbil dan Aneesa. Semoga Allah memberkati ikatan suci ini dan melimpahkan rahmat-Nya ke atas kalian berdua. Semoga juga ikatan ini berkekalan bahagia hingga ke Jannah. Aamiin Ya Rabbal Alamin"
    },
    {
        name: "Mohd Fadly Hashim",
        message: "Tahniah Habil, semoga majlis diberkahi Allah dan diberikan Rahmat."
    },
    {
        name: "Masitah and Azril",
        message: "Alhamdulillah syukur pada Allah.Sampai dah masanya.Tahniah Habbil dan pasangan Moga bahagia dunia akhirat."
    },
    {
        name: "Hj. Abdul Aziz bin Abdul Rahman",
        message: "Selamat Pengantin Baru kpd Habbil dan isteri. Semoga Mahligai dibina dirahmati dan diberkati ALLAH dunia akhirat."
    },
    {
        name: "faizah aziz",
        message: "Selamat pengantin baru! Semoga ikatan ini diberkati Allah, kekal bahagia hingga ke syurga. Moga kasih sayang antara kalian makin erat dari hari ke hari."
    },
    {
        name: "Faridah Muhammad",
        message: "Alhamdulillah! Tahniah Bill n pasangan…semoga diberkati Allaah sentiasa n bahagia hingga ke jannah…Aamiin"
    },
    {
        name: "Mohd Nasir Bin Abu Bakar",
        message: "Selamat pengantin baru Bil & Annesa.. semoga dlm rahmat Allah & berbahagia hingga Jannah"
    },
    {
        name: "Akashah Osman",
        message: "Alhamdulillah... Tahniah kedua mempelai pengantin dan keluarga. Semoga Allah SWT. memberkati dan merahmati kedua pengantin dan keluarga dengan mempermudahkan majlis perkahwinan yg bakal diadakan. Aaminn...."
    },
    {
        name: "Kak/Aunty Gee",
        message: "Alhamdulillah. Wishing you both a lifetime of love and happiness. Cheers to a beautiful journey together."
    },
    {
        name: "Zuhir n fmly",
        message: "Selamat pengantin baru buat kak neesa n pasangan. Smoga kekal till jannah. Barakallah"
    },
    {
        name: "Mohammed Firoz Mahmud",
        message: "Selamat pengantin baru semuga bahagia ke anak cucu,"
    },
    {
        name: "Andy und Elli",
        message: "Aneesa and Habbil, may your journey together be filled with joy, laughter and endless adventures . may your love grow like a tree, with deep roots and reaching high into the sky ... :-)"
    },
    {
        name: "Joseph Leow",
        message: "Blessed wedding to both of you and May God shower you both with His blessings until the end of the days."
    },
    {
        name: "Shinsaku & Sachiko Fukazawa",
        message: "Bil and Aneesa, congratulations on your wedding!! Omedetougozaimasu!! We were very happy to know your marriage! Unfortunately, we won't be abele to attend the wedding, but we are wishing both of you happiness from Japan. I hope you'll visit Japan."
    },
    {
        name: "LOKI & Family",
        message: "Barakallahu lakuma wa baraka \'alaikuma wa jama\'a bainakuma fi khair. Semoga pernikahan ini menjadi wasilah keberkatan, ketenangan dan rahmat Allah. Moga kalian sentiasa dipimpin dengan iman dan taqwa, serta dikurniakan kebahagian hingga ke jannah.."
    },
    {
        name: "Haspa",
        message: "Selamat pengantin baru kpd Habbil & Aneesa..semoga brbahagia hingga ke syurga❤️"
    },
    {
        name: "Nor Afida Awang",
        message: "Selamat Pengantin Baru di hari yg bakal tiba. Moga En Habil dan pasangan dirahmati Allah di dunia, dan di akhirat. Setelah berkahwin, laluilah dunia baru, tanggungjawab baru yg sgt berat. Kebijaksanaan akal sgtlah perlu dgn cara mencari ilmu."
    },
    {
        name: "Ruhana Ahmad",
        message: "Perkahwinan adalah ibadah dan ianya sunnah Nabi SAW, modulnya telah cukup lengkap untuk membawa kita ke syurga jika kita menurut segala yg diperintah-NYA."
    },
    {
        name: "Radzib Hj Yusof",
        message: "\"Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Selamat menempuh hidup baru!\" (Semoga Allah memberkahi kamu dan melimpahkan berkat atas kamu, serta menghimpunkan kamu berdua dalam kebaikan.)"
    },
    {
        name: "Haniff dan Aishah",
        message: "Barakallahu lakum wa baraka alaikum wa jama'a bainakuma fi khair. Selamat pengantin baru! Semoga cinta kalian sentiasa bersemi subur dan rumah tangga menjadi syurga dunia."
    },
    {
        name: "Sabariah Mohamad",
        message: "Selamat Pengantin Baru moga bahagia berkasih sayang hingga ke Jannatul Firdaus. Aamiin."
    },
    {
        name: "Susleen",
        message: "Tahniah kepada pasangan."
    },
    {
        name: "Amilnuddin Ab Rahman",
        message: "Tahniah kpd Bill dan pasangan. Selamat pengantin baru. Semoga kekal bahagia hingga ke anak cucu.."
    },
    {
        name: "KAK NIZA",
        message: "Congratulations to both on your Wedding Day 🥰"
    },
    {
        name: "Tahniah dan Selamat Pengantin Baru.",
        message: "Semoga mahligai yang dibina dipenuhi kasih sayang, ketenangan dan rezeki yang sentiasa melimpah. Moga setiap langkah bersama menjadi lebih bermakna, setiap cabaran menjadi kekuatan, dan setiap hari dipenuhi rahmat serta kebahagiaan tanpa penghujung."
    },
    {
        name: "Hasyyati",
        message: "Hi Bill! Congratsss to you & your wife! Semoga berbahagia bersama hingga ke syurga Allah. Happy for u!"
    },
    {
        name: "Aladin",
        message: "Congrats Habbil & Aneesa 🐾 Wishing you a paws-itively amazing marriage, purr-fectly in sync, and full of meow-velous memories!!!🐾 From: AudiKilly\'s Family 🐾"
    },
    {
        name: "Azam Aziz",
        message: "Pergi ke bendang mencari padi, Pulang petang membawa seri. Semoga cinta kekal abadi, Hidup bersama harmoni berseri. Anak merpati terbang ke hulu, Singgah sebentar di dahan jambu. Dua hati kini bersatu padu, Semoga bahagia sepanjang waktu."
    },
    {
        name: "wanur",
        message: "Selamat menempuh alam perkahwinan. Moga Allah satukan kalian dalam kebaikan, limpahkan rezeki, ketenangan dan kebahagiaan hingga ke syurga"
    },
    {
        name: "Lepat & Alif (D Maya Cattery)",
        message: "Selamat Pengantin Baru Buat Habbil & Isteri. Semoga Kekal Bahagia Hingga Ke Jannah. Aamiin Aamiin Ya Rabbalalamin."
    },
    {
        name: "Sharifah wahida",
        message: "Semoga Allah rahmati dan berkati pernikahan ini , semoga Allah permudahkan segala urusan , Bahgia la sahabat ku dunia akhirat Habill Husain dan Aleesa sehingga ke Jannah...Aamiin"
    },
    {
        name: "Majid Idris",
        message: "Habbil, congratulations to you both on your wedding! Though it's been many years since we last met, my warmest wishes are with you today and always. Selamat Pengantin Baru."
    },
    {
        name: "Golden Clans",
        message: "Tahniah abil dan pasangan. Semoga dipermudahkan urusan. Selamat Pengantin Baru ❤️"
    },
    {
        name: "Ida",
        message: "Tahniah kepada pasangan pengantin Bill dan isteri ♥️ Semoga berbahagia selamanya 🌹"
    },
    {
        name: "Azhar - Dusoon\'s Cattery",
        message: "Selamat Pengantin Baru Habil. Semoga berkekalan hingga ke syurga. Selamat melayari kehidupan dengan senyuman kebahagian. 😊😊"
    },
    {
        name: "Shereene Dutton",
        message: "May all your days together be like heaven on earth♥️"
    },
    {
        name: "Johan and His Cats",
        message: "MashaAllah Tabarakallah, semoga Allah memberkati perkahwinan Habbil dan wife di dunia dan di akhirat ✨ semoga rumahtangga di kurniakan Afwa & Afiyah di dunia dan di akhirat"
    },
    {
        name: "Yati & Azli",
        message: "Tahniah kepada Habil dan pasangan. Alhamdulilah. See you both inshallah. Semoga terus bahagia hinggap akhir hayat ❤️"
    },
    {
        name: "Amir Sariff",
        message: "Si manis Aneesa pelengkap Habbil, Terus bahagia hingga ke Jannah; Bersama meniti hari yang adil, Di bawah naungan rahmat Allah. Selamat Pengantin Baru buat Annesa & Habil ❤️"
    },
    {
        name: "As",
        message: "selamat pegantin baru, semoga kekal bahagia hingga je akhir hayat, cepat dapat baby comel tauuu, muaaaaahhhhh"
    },
    {
        name: "Hafiz of Almerice",
        message: "May the best cat win… but in this marriage, both of you are already champions...May Allah bless your marriage with sakinah, mawaddah, and rahmah. May your home be filled with peace, love, laughter, and prosperity"
    },
    {
        name: "Faez",
        message: "SELAMAT PENGANTIN BARU HABILL DAN PASANGAN, semoga kalian berdua Bahagia sampai ke Akhir hayat dan kalian berdua diberi Kesihatan berpanjangan Aminn"
    },
    {
        name: "Syahmin & Siti",
        message: "Selamat mendirikan masjid...semoga semua berjalan dgn indah hingga ke jannah bersama pasangan..."
    },
    {
        name: "Soleh Solfelix",
        message: "Buat Habbil & isteri, moga kasih bertaut abadi dan hidup harmoni dlm keberkatanNya dunia akhirat 😻 بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ"
    },
    {
        name: "Abg Hafidz & Kak Ezan of Perdana Cattery",
        message: "Congratulations Habbil & Aneesa! May your marriage be filled with barakah, love and endless joy. 💞✨"
    },
    {
        name: "Fahmy Al Qudsy Fam",
        message: "Tahniah kepada Bil dan Wife. Semoga kekal bahagia hingga jannah dan majlis berjalan dengan lancar.Aminn YRA From : Fahmy, Elly, Amanda, Dania & Danish"
    },
    {
        name: "Jai",
        message: "Selamat Pengantin Baru buat Habbil & Aneesa. Semoga berbahagia hingga ke Jannah, AMIN. Semoga dipermudahkan segala urusan."
    },
    {
        name: "Cik bie dan erul",
        message: "Selamat penganti baru utk habbil dan pasangan.. Semoga bahagia dan berkekalan hingga ke jannah.. In syaa Allah.. aminnn"
    },
    {
        name: "Bard Omar",
        message: "Selamat pengantin baru Aneesa dan Habbil, semoga kekal hingga je anak cucu....aaminnn"
    },
    {
        name: "JAN GAN",
        message: "Alhamdulillah syukur ke hadrat Ilahi temetrinya ikatan perkahwinan sahabat yg sgt baik, Abam Bill & Pasangannya 🫶❤️ Didoakan bahagia, murah rezeki & dlm rahmat Ilahi keatas kedua mempelai ini & keluarga mereka 🤲 Aminnn Ya Rabb 🤲🫶❤️"
    },
    {
        name: "حسنول إسماعيا",
        message: "السلام عليكم …… سموݢ بربهاݢيا سننتياس هيڠݢ کجنة🤲🏽🤲🏽🤲🏽 آمين 🤲🏽 يا رب العالمين ❤️🤲🏽❤️"
    },
    {
        name: "Lan / Max",
        message: "Congratulations My fren....! At least you you find your soul mate ❤️. May God bless both of you in this marriage life 🙏💕💖🌹❤️💐🎉"
    },
    {
        name: "Khairuddin & family",
        message: "Selamat pengantin baru to Habbil & Wife. Semoga kekal hingga ke jannah 💐"
    },
    {
        name: "Hj Norzilan Nordin",
        message: "Alhamdulillah...tahniah untuk kedua2 pengantin .... Selamat menempuh alam rumah tangga...moga2 berkekalan hingga ke jannah...aamiin 🤲🤲🤲"
    },
    {
        name: "WAN AINI WAN IBRAHIM",
        message: "Moga majlis berjalan lancar. Tahniah kpd kedua pengantin baharu. Moga kekal berkasih sayang hingga Jannah. Tahniah juga kpd ibu pengantin, Nomi dan bapa pengantin, Awal"
    },
    {
        name: "Grażyna & Andrzej Malaga",
        message: "Congratulation and all the Best for future !!!"
    },
    {
        name: "Norshahidah binti Abd Latib",
        message: "Tabarakaallah semoga Hajjah Anessa dan pasangan, sekeluarga sentiasa dilimpahi rahmat Allah, Insyaallah"
    },
    {
        name: "Wanur",
        message: "Congrats! Selamat pengantin baru. Semoga bahagia selalu."
    },
    {
        name: "KAK INA AND FAMILY",
        message: "CONGRATULATIONS TO THE BOTH OF YOU"
    },
    {
        name: "Hairri Mohammad",
        message: "Tahniah dan selamat pengantin baru kepada Bill dan pasangan. Moga kekal ke akhir hayat membahagiakan keluarga dan ayah bonda."
    },
    {
        name: "Lin",
        message: "Selamat pengantin baru Bil… semoga berbahagia hingga ke anak cucu"
    },
    {
        name: "Kak Aziah",
        message: "Selamat Pengantin Baru Habil. Semoga berbahagia selalu."
    },
    {
        name: "Nik Sulaiman bin Nik Mat",
        message: "Alhamdulillah. Tahniah Bill dan Aneesa. Selamat pengantin baharu, semoga berkekalan ke anak cucu hingga sampai ke Jannah."
    },
];

