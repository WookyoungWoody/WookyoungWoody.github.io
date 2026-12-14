---
layout: about
title: About
permalink: /

description: Senior Researcher at KIMM and Associate Professor at UST, leading AI data center cooling R&D (DLC, immersion, jet impingement), with 10+ years in electronics cooling, two-phase heat transfer, and engineering software development.

hero:
  kicker: [Thermal engineering, "Daejeon, Korea"]
  statement: I'm a thermal engineer specializing in data center and electronics cooling, with 10+ years from two-phase heat transfer to liquid cooling for AI servers.
  roles:
    - title: Senior Researcher
      org: Heat Pump Research Center, [Korea Institute of Machinery and Materials (KIMM)](https://www.kimm.re.kr)
    - title: Associate Professor
      note: Since September 2026
      org: Mechanical Engineering Systems major, KIMM School, [University of Science and Technology (UST)](https://www.ust.ac.kr)
  portrait: prof_pic.jpg
  caption: Fig. 1 · Wookyoung Kim · Ph.D., KAIST, 2021

about_section:
  heading: From model to transfer
  read_further:
    - { label: Academic CV (PDF), meta: "", url: /assets/pdf/cv_academic.pdf }
    - { label: CV, meta: /cv/, url: /cv/ }
    - { label: Projects, meta: /projects/, url: /projects/ }
    - { label: Publications, meta: /publications/, url: /publications/ }
  steps:
    - step: Model
      gist: Design tools before hardware.
      text: Thermal design software for single- and two-phase cold plates, CFD checked against test data, and an AI-based tool that automates the design of direct liquid cooling systems.
    - step: Build
      gist: Loops built in-house.
      text: Test loops for cold plates, immersion cooling and heat exchangers, vacuum and thermal interface test rigs, and complete heat pump systems, from adsorption cycles to low-GWP refrigerants.
    - step: Test
      gist: Data that keeps the models honest.
      text: Thermal resistance, flow visualization and two-phase heat transfer, from chip-scale cold plates to heat exchangers and heat pumps, at room and cryogenic temperatures.
    - step: Transfer
      gist: Designs that leave the lab.
      text: Technology transfers and patents with industry partners, and engineering software people use, such as the KIMMPROP property app.

# Research areas follow _data/project_thrusts.yml (label and url); topics are grouped under each thrust id.
research:
  heading: Research areas
  areas:
    - thrust: datacenter
      topics:
        - {
            name: Data center cooling,
            text: "Immersion cooling, direct liquid cooling (DLC) and jet-impingement cooling for next-generation high-power servers.",
          }
        - { name: High-heat-flux electronics cooling, text: "CPU/GPU cold plate design and focused cooling for next-generation chips." }
        - { name: Two-phase heat transfer, text: "Boiling, evaporation, pulsating heat pipes, vapor chambers and flow visualization." }
    - thrust: hydrogen
      topics:
        - {
            name: Heat exchangers,
            text: "Printed circuit heat exchangers (PCHE) for cryogenic liquid hydrogen; compact heat exchanger design and optimization.",
          }
        - { name: Cryogenic heat transfer, text: "Liquid hydrogen vaporizer design and supercritical fluid heat transfer." }
    - thrust: heatpump
      topics:
        - { name: Heat pump systems, text: "Chemisorption and adsorption heat pumps, and high-temperature heat pumps (300 °C class)." }
        - {
            name: Low-GWP refrigerant systems,
            text: "Next-generation eco-friendly refrigerant development, VLE measurement and equation of state development.",
          }
    - thrust: software
      summary: Thermal performance prediction tools and cross-platform apps, including the KIMMPROP property app.

selected_papers: true
social: true

announcements:
  enabled: false
  scrollable: true
  limit: 5

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

At KIMM I lead liquid cooling R&D for AI servers as PI or project lead: direct liquid cooling, immersion cooling and two-phase direct-to-chip cold plates. My work began with pulsating heat pipes at KAIST (Ph.D. 2021), and since September 2026 I also teach at UST as an Associate Professor. I take each design from model to transfer.
