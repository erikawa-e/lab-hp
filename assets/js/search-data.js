
const currentUrl = window.location.href;
const siteUrl = "https://erikawa-e.github.io"; 
let updatedUrl = currentUrl.replace("https://erikawa-e.github.io/lab-hp", "");
if (currentUrl.length == updatedUrl.length && currentUrl.startsWith("http://127.0.0.1")) {
  const otherSiteUrl = siteUrl.replace("localhost", "127.0.0.1");
  updatedUrl = currentUrl.replace(otherSiteUrl + "/lab-hp", "");
}
if ("".length > 0) {
  updatedUrl = updatedUrl.replace("/", "");
}
// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation menu",
    handler: () => {
      window.location.href = "/lab-hp/";
    },
  },{id: "nav-people",
          title: "People",
          description: "Members of the FEBQI research team",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/lab-hp/people/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "Lab news and updates",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/lab-hp/blog/";
          },
        },{id: "dropdown-publications",
              title: "Publications",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/lab-hp/publications/";
              },
            },{id: "dropdown-presentations",
              title: "Presentations",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/lab-hp/presentations/";
              },
            },{id: "dropdown-outreach",
              title: "Outreach",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/lab-hp/outreach/";
              },
            },{id: "dropdown-awards",
              title: "Awards",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/lab-hp/awards/";
              },
            },{id: "dropdown-export",
              title: "Export",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/lab-hp/export/";
              },
            },{id: "nav-projects",
          title: "Projects",
          description: "Selected research projects and activities.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/lab-hp/projects/";
          },
        },{id: "nav-grants",
          title: "Grants",
          description: "We gratefully acknowledge financial support from the following sources.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/lab-hp/grants/";
          },
        },{id: "nav-access",
          title: "Access",
          description: "How to find us",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/lab-hp/access/";
          },
        },{id: "post-yiran-tian-received-a-poster-award-at-isntt2026",
        
          title: "Yiran Tian received a Poster Award at ISNTT2026",
        
        description: "International School and Symposium on Nanodevices and quanTum Technologies (ISNTT2026)",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/isntt2026-poster-award/";
          
        },
      },{id: "post-strong-coupling-between-collective-electron-oscillations-and-photons-in-vacuum",
        
          title: "Strong coupling between collective electron oscillations and photons in vacuum",
        
        description: "A foundation for electron-photon hybrid systems toward quantum information technology",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/plasmon-natcomm/";
          
        },
      },{id: "post-inquot2026-workshop-held-at-riken-wako-campus",
        
          title: "InQuot2026 workshop held at RIKEN Wako Campus",
        
        description: "International Workshop on Quantum Dot Technology (InQuot2026), organized by masQuot/InGeQT",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/inquot2026-workshop/";
          
        },
      },{id: "post-neon-charge-qubit-paper-posted-on-arxiv",
        
          title: "Neon charge qubit paper posted on arXiv",
        
        description: "Our neon charge qubit paper is now on arXiv",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/neon-qubit-arxiv/";
          
        },
      },{id: "post-workshop-towards-spin-qubits-of-electrons-on-solid-neon",
        
          title: "Workshop: Towards Spin Qubits of Electrons on Solid Neon",
        
        description: "Workshop hosted at RIKEN Wako Campus (hybrid)",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/workshop-spin-qubits-solid-neon/";
          
        },
      },{id: "post-welcome-back-xianjing",
        
          title: "Welcome back, Xianjing!",
        
        description: "Xianjing Zhou is visiting for one week",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/xianjing-visit/";
          
        },
      },{id: "post-hochan-chung-receives-best-bachelor-39-s-thesis-award",
        
          title: "Hochan Chung receives Best Bachelor&#39;s Thesis Award",
        
        description: "Hochan Chung receives Best Bachelor&#39;s Thesis Award",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/hochan-award/";
          
        },
      },{id: "post-happy-80th-birthday-oleksiy",
        
          title: "Happy 80th birthday, Oleksiy!",
        
        description: "Celebrating birthdays in the lab",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/birthdays/";
          
        },
      },{id: "post-plasmon-paper-posted-on-arxiv",
        
          title: "Plasmon paper posted on arXiv",
        
        description: "Our plasmon paper is now on arXiv",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/plasmon-arxiv/";
          
        },
      },{id: "post-our-review-article-on-quantum-computing-published-in-a-french-alumni-magazine",
        
          title: "Our Review Article on Quantum Computing Published in a French Alumni Magazine",
        
        description: "Review article by Yamada, Giovansili, and Kawakami published in French alumni magazine",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2026/french-review-article/";
          
        },
      },{id: "post-tetsu-39-s-farewell-party",
        
          title: "Tetsu&#39;s farewell party",
        
        description: "Farewell party for Tetsuyoshi Yamada",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2025/tetsu-farewell/";
          
        },
      },{id: "post-great-news-to-share",
        
          title: "Great News to Share",
        
        description: "PRL paper selected as Editors&#39; Suggestion and poster award at LT30",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2025/prl-editors-suggestion/";
          
        },
      },{id: "post-new-cryogenic-microwave-source-developed-using-a-tunnel-diode-oscillator",
        
          title: "New cryogenic microwave source developed using a tunnel diode oscillator",
        
        description: "New cryogenic microwave source developed using a tunnel diode oscillator",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2024/tdo-paper/";
          
        },
      },{id: "post-sander-39-s-farewell-party",
        
          title: "Sander&#39;s Farewell party",
        
        description: "Farewell party for Sander van Haagen",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2024/sander-farewell/";
          
        },
      },{id: "post-fcp-workshop-at-oist",
        
          title: "FCP workshop at OIST",
        
        description: "OIST Workshop &quot;Quantum Technologies with Floating Charged Particles&quot;",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2024/fcp-workshop-oist/";
          
        },
      },{id: "post-team-photo-april-2024",
        
          title: "Team photo, April 2024",
        
        description: "FEBQI team photo, April 2024",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2024/team-photo/";
          
        },
      },{id: "post-xianjing-39-s-farewell-party",
        
          title: "Xianjing&#39;s farewell party",
        
        description: "Farewell party for Xianjing Zhou",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2023/xianjing-farewell/";
          
        },
      },{id: "post-entretien-avec-le-dr-erika-kawakami-chercheuse-en-informatique-quantique",
        
          title: "Entretien avec le Dr. Erika Kawakami, chercheuse en informatique quantique",
        
        description: "Interview published by the French Embassy in Japan (Portraits de femmes en sciences)",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2023/interview-fr/";
          
        },
      },{id: "post-ivan-39-s-poster-received-the-best-poster-award-at-ult2022",
        
          title: "Ivan&#39;s poster received the best poster award at ULT2022!",
        
        description: "Best poster award at ULT2022 conference",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2022/ivan-best-poster-ult2022/";
          
        },
      },{id: "post-cherry-blossoms-burst-into-bloom-at-riken",
        
          title: "Cherry blossoms burst into bloom at RIKEN",
        
        description: "Spring cherry blossoms at RIKEN Wako campus",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/lab-hp/blog/2022/cherry-blossoms-2022/";
          
        },
      },{id: "projects-overview-of-the-floating-electron-system",
          title: 'Overview of the Floating Electron System',
          description: "Electrons floating in vacuum above liquid helium and solid neon",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/0-project/";
            },},{id: "projects-rydberg-transitions",
          title: 'Rydberg Transitions',
          description: "Quantum capacitance induced by Rydberg transitions",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/1-project/";
            },},{id: "projects-cryogenic-electronics",
          title: 'Cryogenic Electronics',
          description: "Development of cryogenic microwave sources for scalable quantum computing",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/3-project/";
            },},{id: "projects-this-website",
          title: 'This Website',
          description: "Built with Jekyll and GitHub Pages, primarily by Claude Code",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/7-project/";
            },},{id: "projects-plasmon-photon-coherent-coupling",
          title: 'Plasmon–Photon Coherent Coupling',
          description: "Coherent coupling between plasmons and photons in a clean two-dimensional electron system",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/8-project/";
            },},{id: "projects-electrons-on-solid-neon-toward-high-fidelity-qubits",
          title: 'Electrons on Solid Neon: Toward High-Fidelity Qubits',
          description: "Nb-Ti-N nanowire resonators and prospects for spin-photon coupling with electrons on solid neon",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/9-project/";
            },},{id: "projects-研究概要",
          title: '研究概要',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/2-project/";
            },},{id: "projects-量子ドット",
          title: '量子ドット',
          description: "電子を狭い空間に閉じ込めた人工の原子",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/4-project/";
            },},{id: "projects-量子コンピュータ",
          title: '量子コンピュータ',
          description: "量子の重ね合わせともつれを使う新しいコンピュータ",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/5-project/";
            },},{id: "projects-液体ヘリウム上の浮揚電子",
          title: '液体ヘリウム上の浮揚電子',
          description: "液体ヘリウム表面の真空中に浮かぶ電子と量子コンピュータ",
          section: "Projects",handler: () => {
              window.location.href = "/lab-hp/projects/6-project/";
            },},{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/febqi.bsky.social", "_blank");
        },
      },{
          id: 'lang-ja',
          title: 'ja',
          section: 'Languages',
          handler: () => {
            window.location.href = "/lab-hp/ja" + updatedUrl;
          },
        },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
