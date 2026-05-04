// Be동사 매칭 게임 데이터
// Each chapter: { id, title, desc, questions: [{ id, subject, answer, hint? }] }
// answer = correct be-verb for that subject

var CHAPTERS = [
  {
    id: 1, title: "Chapter 1", desc: "현재형 기초",
    questions: [
      { id:1, subject:"I", answer:"am" },
      { id:2, subject:"You", answer:"are" },
      { id:3, subject:"He", answer:"is" },
      { id:4, subject:"She", answer:"is" },
      { id:5, subject:"It", answer:"is" },
      { id:6, subject:"We", answer:"are" },
      { id:7, subject:"They", answer:"are" },
      { id:8, subject:"The dog", answer:"is" },
      { id:9, subject:"My mom", answer:"is" },
      { id:10, subject:"You and I", answer:"are" },
    ]
  },
  {
    id: 2, title: "Chapter 2", desc: "과거형 기초",
    questions: [
      { id:11, subject:"I", answer:"was" },
      { id:12, subject:"You", answer:"were" },
      { id:13, subject:"He", answer:"was" },
      { id:14, subject:"She", answer:"was" },
      { id:15, subject:"It", answer:"was" },
      { id:16, subject:"We", answer:"were" },
      { id:17, subject:"They", answer:"were" },
      { id:18, subject:"The dog", answer:"was" },
      { id:19, subject:"My father", answer:"was" },
      { id:20, subject:"Tom and Jane", answer:"were" },
    ]
  },
  {
    id: 3, title: "Chapter 3", desc: "현재형 (일반/복수)",
    questions: [
      { id:21, subject:"The building", answer:"is" },
      { id:22, subject:"The books", answer:"are" },
      { id:23, subject:"The flowers", answer:"are" },
      { id:24, subject:"My friend and I", answer:"are" },
      { id:25, subject:"The teacher", answer:"is" },
      { id:26, subject:"You and your sister", answer:"are" },
      { id:27, subject:"The car", answer:"is" },
      { id:28, subject:"The students", answer:"are" },
      { id:29, subject:"This apple", answer:"is" },
      { id:30, subject:"Sam and I", answer:"are" },
    ]
  },
  {
    id: 4, title: "Chapter 4", desc: "과거형 (일반/복수)",
    questions: [
      { id:31, subject:"The weather", answer:"was" },
      { id:32, subject:"The trees", answer:"were" },
      { id:33, subject:"The bus", answer:"was" },
      { id:34, subject:"My parents", answer:"were" },
      { id:35, subject:"Sarah and Mike", answer:"were" },
      { id:36, subject:"The movie", answer:"was" },
      { id:37, subject:"The children", answer:"were" },
      { id:38, subject:"You and I", answer:"were" },
      { id:39, subject:"The pizza", answer:"was" },
      { id:40, subject:"Those birds", answer:"were" },
    ]
  },
  {
    id: 5, title: "Chapter 5", desc: "혼합 실전 1",
    questions: [
      { id:41, subject:"It", answer:"is", hint:"현재" },
      { id:42, subject:"They", answer:"were", hint:"과거" },
      { id:43, subject:"The desk", answer:"is", hint:"현재" },
      { id:44, subject:"We", answer:"are", hint:"현재" },
      { id:45, subject:"The library", answer:"was", hint:"과거" },
      { id:46, subject:"The toys", answer:"were", hint:"과거" },
      { id:47, subject:"My brother and I", answer:"are", hint:"현재" },
      { id:48, subject:"She", answer:"was", hint:"과거" },
      { id:49, subject:"The boxes", answer:"are", hint:"현재" },
      { id:50, subject:"You and Tim", answer:"were", hint:"과거" },
    ]
  },
  {
    id: 6, title: "Chapter 6", desc: "부정문 (현재)",
    questions: [
      { id:51, subject:"I", answer:"am not" },
      { id:52, subject:"You", answer:"are not" },
      { id:53, subject:"The pencil", answer:"is not" },
      { id:54, subject:"Minji and I", answer:"are not" },
      { id:55, subject:"The buses", answer:"are not" },
      { id:56, subject:"He", answer:"is not" },
      { id:57, subject:"The park", answer:"is not" },
      { id:58, subject:"They", answer:"are not" },
      { id:59, subject:"My friends", answer:"are not" },
      { id:60, subject:"It", answer:"is not" },
    ]
  },
  {
    id: 7, title: "Chapter 7", desc: "부정문 (과거)",
    questions: [
      { id:61, subject:"I", answer:"was not" },
      { id:62, subject:"We", answer:"were not" },
      { id:63, subject:"The building", answer:"was not" },
      { id:64, subject:"You and Mom", answer:"were not" },
      { id:65, subject:"She", answer:"was not" },
      { id:66, subject:"The cats", answer:"were not" },
      { id:67, subject:"My brother", answer:"was not" },
      { id:68, subject:"The shoes", answer:"were not" },
      { id:69, subject:"It", answer:"was not" },
      { id:70, subject:"They", answer:"were not" },
    ]
  },
  {
    id: 8, title: "Chapter 8", desc: "현재 혼합 (부정 포함)",
    questions: [
      { id:71, subject:"The sky", answer:"is" },
      { id:72, subject:"I", answer:"am not" },
      { id:73, subject:"My sister and I", answer:"are" },
      { id:74, subject:"The computer", answer:"is not" },
      { id:75, subject:"You", answer:"are" },
      { id:76, subject:"The teachers", answer:"are" },
      { id:77, subject:"He and She", answer:"are not" },
      { id:78, subject:"This book", answer:"is" },
      { id:79, subject:"They", answer:"are not" },
      { id:80, subject:"It", answer:"is" },
    ]
  },
  {
    id: 9, title: "Chapter 9", desc: "과거 혼합 (부정 포함)",
    questions: [
      { id:81, subject:"I", answer:"was not" },
      { id:82, subject:"The party", answer:"was" },
      { id:83, subject:"Sujin and Jinho", answer:"were" },
      { id:84, subject:"You", answer:"were" },
      { id:85, subject:"The trees", answer:"were not" },
      { id:86, subject:"She", answer:"was" },
      { id:87, subject:"The sandwiches", answer:"were" },
      { id:88, subject:"My house", answer:"was not" },
      { id:89, subject:"We", answer:"were not" },
      { id:90, subject:"The phone", answer:"was not" },
    ]
  },
  {
    id: 10, title: "Chapter 10", desc: "불규칙 단수",
    questions: [
      { id:91, subject:"The child", answer:"is", hint:"현재" },
      { id:92, subject:"The person", answer:"was", hint:"과거" },
      { id:93, subject:"My foot", answer:"is", hint:"현재" },
      { id:94, subject:"A tooth", answer:"is", hint:"현재" },
      { id:95, subject:"The mouse", answer:"was", hint:"과거" },
      { id:96, subject:"The man", answer:"is", hint:"현재" },
      { id:97, subject:"The woman", answer:"was", hint:"과거" },
      { id:98, subject:"A leaf", answer:"is", hint:"현재" },
      { id:99, subject:"The knife", answer:"was", hint:"과거" },
      { id:100, subject:"The ox", answer:"is", hint:"현재" },
    ]
  },
  {
    id: 11, title: "Chapter 11", desc: "불규칙 복수",
    questions: [
      { id:101, subject:"The children", answer:"are", hint:"현재" },
      { id:102, subject:"The people", answer:"were", hint:"과거" },
      { id:103, subject:"My feet", answer:"are", hint:"현재" },
      { id:104, subject:"The teeth", answer:"are", hint:"현재" },
      { id:105, subject:"The mice", answer:"were", hint:"과거" },
      { id:106, subject:"The men", answer:"are", hint:"현재" },
      { id:107, subject:"The women", answer:"were", hint:"과거" },
      { id:108, subject:"The leaves", answer:"are", hint:"현재" },
      { id:109, subject:"The knives", answer:"were", hint:"과거" },
      { id:110, subject:"The oxen", answer:"are", hint:"현재" },
    ]
  },
  {
    id: 12, title: "Chapter 12", desc: "불규칙 'and' 복수",
    questions: [
      { id:111, subject:"The child and dad", answer:"are" },
      { id:112, subject:"Person and dog", answer:"are" },
      { id:113, subject:"Feet and hands", answer:"were" },
      { id:114, subject:"Tooth and gum", answer:"were" },
      { id:115, subject:"Mouse and cat", answer:"are" },
      { id:116, subject:"Man and woman", answer:"were" },
      { id:117, subject:"Leaf and flower", answer:"are" },
      { id:118, subject:"Knife and fork", answer:"are" },
      { id:119, subject:"You and children", answer:"were" },
      { id:120, subject:"Ox and cow", answer:"were" },
    ]
  },
  {
    id: 13, title: "Chapter 13", desc: "불규칙 부정 혼합",
    questions: [
      { id:121, subject:"The children", answer:"are not", hint:"현재" },
      { id:122, subject:"The person", answer:"was not", hint:"과거" },
      { id:123, subject:"My feet", answer:"were not", hint:"과거" },
      { id:124, subject:"The teeth", answer:"are not", hint:"현재" },
      { id:125, subject:"The mouse", answer:"is not", hint:"현재" },
      { id:126, subject:"The men", answer:"were not", hint:"과거" },
      { id:127, subject:"The woman", answer:"is not", hint:"현재" },
      { id:128, subject:"The leaves", answer:"were not", hint:"과거" },
      { id:129, subject:"The knife", answer:"is not", hint:"현재" },
      { id:130, subject:"The oxen", answer:"were not", hint:"과거" },
    ]
  },
  {
    id: 14, title: "Chapter 14", desc: "종합 혼합 1",
    questions: [
      { id:131, subject:"I", answer:"am", hint:"현재" },
      { id:132, subject:"The building", answer:"was", hint:"과거" },
      { id:133, subject:"You and I", answer:"are", hint:"현재" },
      { id:134, subject:"The mice", answer:"were", hint:"과거" },
      { id:135, subject:"She", answer:"is not", hint:"현재 부정" },
      { id:136, subject:"They", answer:"are", hint:"현재" },
      { id:137, subject:"The child", answer:"was", hint:"과거" },
      { id:138, subject:"My friends", answer:"were not", hint:"과거 부정" },
      { id:139, subject:"It", answer:"is", hint:"현재" },
      { id:140, subject:"The boxes", answer:"are", hint:"현재" },
    ]
  },
  {
    id: 15, title: "Chapter 15", desc: "종합 혼합 2",
    questions: [
      { id:141, subject:"The people", answer:"are", hint:"현재" },
      { id:142, subject:"A leaf", answer:"was not", hint:"과거 부정" },
      { id:143, subject:"He and brother", answer:"were", hint:"과거" },
      { id:144, subject:"The tooth", answer:"is", hint:"현재" },
      { id:145, subject:"We", answer:"are not", hint:"현재 부정" },
      { id:146, subject:"I", answer:"am not", hint:"현재 부정" },
      { id:147, subject:"The men", answer:"were not", hint:"과거 부정" },
      { id:148, subject:"The car", answer:"is", hint:"현재" },
      { id:149, subject:"You", answer:"were", hint:"과거" },
      { id:150, subject:"The children", answer:"are", hint:"현재" },
    ]
  },
  {
    id: 16, title: "Chapter 16", desc: "종합 혼합 3",
    questions: [
      { id:151, subject:"My foot", answer:"is not", hint:"현재 부정" },
      { id:152, subject:"The knives", answer:"were", hint:"과거" },
      { id:153, subject:"It", answer:"was", hint:"과거" },
      { id:154, subject:"The women", answer:"are", hint:"현재" },
      { id:155, subject:"Minji & Suho", answer:"are not", hint:"현재 부정" },
      { id:156, subject:"The person", answer:"was not", hint:"과거 부정" },
      { id:157, subject:"They", answer:"are", hint:"현재" },
      { id:158, subject:"You & cat", answer:"were not", hint:"과거 부정" },
      { id:159, subject:"The tree", answer:"is", hint:"현재" },
      { id:160, subject:"These oxen", answer:"were", hint:"과거" },
    ]
  },
  {
    id: 17, title: "Chapter 17", desc: "종합 혼합 4",
    questions: [
      { id:161, subject:"The children", answer:"were not", hint:"과거 부정" },
      { id:162, subject:"Mom and I", answer:"are", hint:"현재" },
      { id:163, subject:"The mouse", answer:"is not", hint:"현재 부정" },
      { id:164, subject:"I", answer:"am", hint:"현재" },
      { id:165, subject:"Those teeth", answer:"were", hint:"과거" },
      { id:166, subject:"The water", answer:"is", hint:"현재" },
      { id:167, subject:"He", answer:"was", hint:"과거" },
      { id:168, subject:"The leaves", answer:"are not", hint:"현재 부정" },
      { id:169, subject:"My shoes", answer:"are", hint:"현재" },
      { id:170, subject:"A person", answer:"was", hint:"과거" },
    ]
  },
  {
    id: 18, title: "Chapter 18", desc: "종합 혼합 5",
    questions: [
      { id:171, subject:"The man", answer:"was not", hint:"과거 부정" },
      { id:172, subject:"You", answer:"are not", hint:"현재 부정" },
      { id:173, subject:"The knives", answer:"are", hint:"현재" },
      { id:174, subject:"We", answer:"were", hint:"과거" },
      { id:175, subject:"The child", answer:"is", hint:"현재" },
      { id:176, subject:"My feet", answer:"were", hint:"과거" },
      { id:177, subject:"It", answer:"is", hint:"현재" },
      { id:178, subject:"The women", answer:"are not", hint:"현재 부정" },
      { id:179, subject:"Tom & Jerry", answer:"were", hint:"과거" },
      { id:180, subject:"The library", answer:"is not", hint:"현재 부정" },
    ]
  },
  {
    id: 19, title: "Chapter 19", desc: "종합 혼합 6",
    questions: [
      { id:181, subject:"The oxen", answer:"are", hint:"현재" },
      { id:182, subject:"My father", answer:"was not", hint:"과거 부정" },
      { id:183, subject:"I", answer:"was", hint:"과거" },
      { id:184, subject:"They", answer:"are not", hint:"현재 부정" },
      { id:185, subject:"The knife", answer:"is", hint:"현재" },
      { id:186, subject:"You and I", answer:"were", hint:"과거" },
      { id:187, subject:"The people", answer:"were", hint:"과거" },
      { id:188, subject:"A leaf", answer:"is not", hint:"현재 부정" },
      { id:189, subject:"The toys", answer:"were", hint:"과거" },
      { id:190, subject:"She", answer:"is", hint:"현재" },
    ]
  },
];
