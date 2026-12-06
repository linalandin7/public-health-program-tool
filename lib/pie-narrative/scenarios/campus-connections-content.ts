import type { AuthoredScenarioContent } from "../types";

// User-supplied narrative, imported without runtime generation.
export const campusContent = {
  sourceSha256:
    "2f4bc018b7ef9b680bedde7cf0346c5f096f2356874802cce87fe0b376092559",
  responseTextSha256:
    "a1fe48ed22a0d471900eda3d5bf6769354699acf3c4e6ed18316e925b2ad3d9f",
  insightTextSha256:
    "ae978e8c2bb242047083b49497106f103951b1ae5ff47fa0a3025bffe004b534",
  introduction: [
    "You've recently been given the opportunity to develop a physical activity initiative at Alvin College, where many students struggle to incorporate regular physical activity into their daily lives.",
    "With limited funding, existing campus resources, and one academic semester to make an impact, you'll need to develop an initiative, navigate unexpected challenges, and evaluate your efforts.",
    "The decisions you make will influence the direction and future of your initiative.",
  ],
  screens: {
    "1": {
      title: "Your First Day",
      time: "Week 1",
      narrative: [
        {
          text: "It's your first day working on a new health promotion initiative at Alvin College. The college has identified low physical activity levels among students as an area of concern.",
        },
        {
          text: "You're invited to meet with Dr. Morgan to discuss your assignment.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "We have a recreation center, student organizations, and several existing wellness resources, but we're concerned that many students aren't taking advantage of them.",
            },
            {
              text: "I'd particularly like us to reach students who aren't already physically active. We have a modest budget, and I'd like to see something launched within the next month.",
            },
          ],
        },
      ],
      prompt: "Where will you begin?",
      responses: [
        {
          id: "A",
          label:
            "Speak informally with students to learn more about their physical activity habits, interests, and perceived barriers.",
          insight:
            "You are conducting a participatory needs assessment to understand the population's experiences. Informal conversations may provide valuable insights but may not represent all students.",
        },
        {
          id: "B",
          label:
            "Review existing student health surveys, recreation center participation records, and research on college student physical activity.",
          insight:
            "You are applying evidence-informed planning by reviewing existing data and research. Available evidence may not fully reflect current local needs.",
        },
        {
          id: "C",
          label:
            "Launch a small exploratory awareness campaign to generate student interest and learn how students respond to physical activity messaging.",
          insight:
            "Health communication can influence outcome expectations (Social Cognitive Theory). Awareness and interest do not necessarily translate into behavior change.",
        },
        {
          id: "D",
          label:
            "Meet with recreation center staff and student organization leaders to identify existing resources and potential opportunities for collaboration.",
          insight:
            "You are applying asset-based planning and stakeholder collaboration. Available resources may not necessarily align with the population's most important needs.",
        },
      ],
    },
    "2A": {
      title: "More Than Meets the Eye",
      time: "Week 2",
      narrative: [
        {
          text: "You've spent the past week speaking with students about their physical activity habits.",
        },
        {
          text: "Although many students express interest in becoming more active, their experiences and barriers differ considerably.",
        },
      ],
      dialogue: [
        {
          characterId: "maya",
          lines: [
            {
              text: "Between commuting, classes, and work, I don't really have much time to go to the gym. It's not that I don't want to be active.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "Some students feel intimidated by the recreation center. I know a few people who would probably volunteer to help if we created something more approachable.",
            },
          ],
        },
      ],
      prompt: "What will you do with this information?",
      responses: [
        {
          id: "A",
          label:
            "Work with Jordan to establish a student advisory group that can help guide the initiative's development.",
          insight:
            "You are strengthening participatory planning and community ownership. Advisory groups may still overlook students who are less connected to campus organizations.",
        },
        {
          id: "B",
          label:
            "Conduct additional targeted conversations with commuter students and students who are not involved in campus organizations.",
          insight:
            "You are prioritizing health equity by seeking underrepresented perspectives. Additional data collection requires time but may reveal overlooked barriers.",
        },
        {
          id: "C",
          label:
            "Bring the student feedback to Alex and collaborate on activities that can be delivered using existing recreation center resources.",
          insight:
            "You are combining community feedback with asset-based planning. Operational constraints may limit how fully student needs can be addressed.",
        },
        {
          id: "D",
          label:
            "Develop a preliminary intervention proposal based on the feedback and circulate it among students and campus partners for review.",
          insight:
            "You are applying iterative program planning by seeking feedback on a proposed intervention. Students have less influence over the initial design than they would through direct collaboration.",
        },
      ],
      continuation: [
        {
          text: "You realize that many of the students you've spoken with are already involved in campus organizations.",
        },
      ],
    },
    "2B": {
      title: "Missing Students",
      time: "Week 2",
      narrative: [
        {
          text: "You've reviewed existing student health surveys, recreation center participation records, and relevant research.",
        },
        {
          text: "The available information suggests that physical inactivity is a concern, but the student health survey is two years old and most recreation center records describe students who already use the facility.",
        },
      ],
      dialogue: [
        {
          characterId: "alex",
          lines: [
            {
              text: "We have pretty good information about the students who come here regularly. The students who never walk through our doors are a little harder to understand.",
            },
          ],
        },
      ],
      prompt:
        "How will you address the limitations of your existing information?",
      responses: [
        {
          id: "A",
          label:
            "Conduct a brief targeted survey of students who rarely or never use the recreation center.",
          insight:
            "You are collecting primary data to address gaps in existing evidence. Reaching students who are disconnected from campus wellness services may be challenging.",
        },
        {
          id: "B",
          label:
            "Work with Alex to adapt existing recreation programs to make them more accessible to less-active students.",
          insight:
            "You are applying asset-based intervention adaptation. Recreation center staff may have limited insight into the experiences of students who do not use their services.",
        },
        {
          id: "C",
          label:
            "Identify an evidence-based physical activity intervention from the literature and adapt it to the college's available resources.",
          insight:
            "You are applying evidence-informed intervention planning. An intervention that worked elsewhere may require adaptation to fit a different population and setting.",
        },
        {
          id: "D",
          label:
            "Share your research findings with Jordan and other student leaders to gather their perspectives before selecting an intervention.",
          insight:
            "You are integrating research evidence with community perspectives. Students outside established campus networks may still be underrepresented.",
        },
      ],
    },
    "2C": {
      title: "Everyone Has Seen the Posters",
      time: "Week 2",
      narrative: [
        {
          text: "Your exploratory awareness campaign has generated some interest. Students have viewed and shared your promotional materials, but it is unclear whether the campaign is influencing their physical activity.",
        },
      ],
      dialogue: [
        {
          characterId: "maya",
          lines: [
            {
              text: "I've seen some of the posts, and they're pretty motivating. But knowing that exercise is good for me doesn't really change how busy my schedule is.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "People are definitely noticing the campaign. Maybe we can build on that momentum.",
            },
          ],
        },
      ],
      prompt: "How will you build on the initial campaign?",
      responses: [
        {
          id: "A",
          label:
            "Use the campaign's communication channels to gather student feedback about their interests, challenges, and preferred activity opportunities.",
          insight:
            "You are applying formative evaluation to guide intervention development. Feedback from students who engage with the campaign may not represent those who remain disconnected.",
        },
        {
          id: "B",
          label:
            "Expand the campaign to include practical demonstrations of physical activities students can incorporate into their daily routines.",
          insight:
            "You are targeting behavioral capability (Social Cognitive Theory) by developing practical knowledge and skills. Environmental barriers may still prevent students from applying what they learn.",
        },
        {
          id: "C",
          label:
            "Introduce a short activity challenge with personalized goals and recognition for participation.",
          insight:
            "You are targeting self-efficacy and reinforcement (Social Cognitive Theory). Motivation may decline once the challenge or its incentives end.",
        },
        {
          id: "D",
          label:
            "Recruit student ambassadors to model how they incorporate physical activity into their everyday lives.",
          insight:
            "You are applying observational learning (Social Cognitive Theory). Role models are more useful when their experiences are relatable to the intended population.",
        },
      ],
    },
    "2D": {
      title: "An Offer From the Gym",
      time: "Week 2",
      narrative: [
        {
          text: "Your meetings with campus partners have revealed several resources that could support your initiative.",
        },
        {
          text: "The recreation center offers free access to facilities, equipment, and existing instructors. However, many available instructional periods overlap with students' academic schedules.",
        },
      ],
      dialogue: [
        {
          characterId: "alex",
          lines: [
            {
              text: "We have equipment and instructors who could help. The biggest challenge is finding times that work within our existing schedule.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "I know some students who might be interested in leading activities, but they'd probably need some guidance.",
            },
          ],
        },
      ],
      prompt: "How will you move forward with these opportunities?",
      responses: [
        {
          id: "A",
          label:
            "Organize a collaborative planning meeting with campus partners and students to identify an approach that aligns available resources with student needs.",
          insight:
            "You are applying collaborative and participatory planning. Coordinating multiple stakeholder perspectives requires time and effort.",
        },
        {
          id: "B",
          label:
            "Work with Alex to develop beginner-friendly activities using existing facilities and instructor availability.",
          insight:
            "You are targeting behavioral capability and self-efficacy (Social Cognitive Theory). Existing schedules may continue to create environmental barriers.",
        },
        {
          id: "C",
          label:
            "Negotiate fewer but shorter instructional sessions offered at a wider variety of times.",
          insight:
            "You are addressing organizational-level barriers (Social Ecological Model). Greater scheduling flexibility may reduce the number or duration of activities offered.",
        },
        {
          id: "D",
          label:
            "Partner with Jordan to develop student-led activities outside the recreation center, supported by staff training and guidance.",
          insight:
            "You are applying observational learning (Social Cognitive Theory) through peer-led activities. Volunteer recruitment and training require implementation capacity.",
        },
      ],
    },
    "3A": {
      title: "A Seat at the Table",
      time: "Week 3",
      narrative: [
        {
          text: "Your student advisory group has helped guide your planning.",
          when: {
            chose: {
              screenId: "2A",
              responseId: "A",
            },
          },
        },
        {
          text: "Additional conversations have provided a wider range of student perspectives.",
          when: {
            chose: {
              screenId: "2A",
              responseId: "B",
            },
          },
        },
        {
          text: "Your targeted survey has provided insights into students who rarely use campus recreation services.",
          when: {
            chose: {
              screenId: "2B",
              responseId: "A",
            },
          },
        },
        {
          text: "Student leaders have helped contextualize your research findings.",
          when: {
            chose: {
              screenId: "2B",
              responseId: "D",
            },
          },
        },
        {
          text: "Campaign feedback has provided insights into student interests and barriers.",
          when: {
            chose: {
              screenId: "2C",
              responseId: "A",
            },
          },
        },
        {
          text: "Student ambassadors have contributed their perspectives and experiences.",
          when: {
            chose: {
              screenId: "2C",
              responseId: "D",
            },
          },
        },
        {
          text: "Collaborative planning has brought together students and campus partners.",
          when: {
            chose: {
              screenId: "2D",
              responseId: "A",
            },
          },
        },
        {
          text: "Your student-led partnership has created opportunities to combine peer involvement with campus resources.",
          when: {
            chose: {
              screenId: "2D",
              responseId: "D",
            },
          },
        },
        {
          text: "Your planning efforts have helped you bring together student perspectives and campus resources.",
        },
        {
          text: "You meet with your campus partners to determine which type of intervention will be most appropriate.",
        },
      ],
      dialogue: [
        {
          characterId: "jordan",
          lines: [
            {
              text: "I think students would feel more comfortable getting active with people they can relate to. Having friends involved could make a difference.",
            },
          ],
        },
        {
          characterId: "maya",
          lines: [
            {
              text: "I'd like something that fits into my schedule and helps me figure out what to do. Sometimes I don't really know where to start.",
            },
          ],
        },
        {
          characterId: "alex",
          lines: [
            {
              text: "We have enough resources to support one main initiative. We just need to be realistic about what we can deliver.",
            },
          ],
        },
      ],
      prompt: "Which intervention will you develop?",
      responses: [
        {
          id: "A",
          label:
            "Develop flexible, peer-led physical activity sessions that students can attend throughout the week.",
          insight:
            "You are targeting observational learning and social support (Social Cognitive Theory). Peer-led activities require reliable volunteer participation and coordination.",
        },
        {
          id: "B",
          label:
            "Develop structured beginner-friendly exercise workshops led by trained instructors, with activities that gradually build students' skills and confidence.",
          insight:
            "You are targeting behavioral capability and self-efficacy (Social Cognitive Theory). Scheduled workshops may remain inaccessible to students with competing responsibilities.",
        },
        {
          id: "C",
          label:
            "Develop a personalized physical activity challenge in which students establish individual goals, track progress, and receive recognition for achieving milestones.",
          insight:
            "You are targeting self-regulation and reinforcement (Social Cognitive Theory). Maintaining engagement beyond the initial excitement may be challenging.",
        },
        {
          id: "D",
          label:
            "Develop a digital education campaign featuring adaptable exercise demonstrations, activity-planning strategies, and information about physical activity benefits.",
          insight:
            "You are targeting behavioral capability and outcome expectations (Social Cognitive Theory). Digital education offers limited opportunities for direct interpersonal support.",
        },
      ],
    },
    "3B": {
      title: "The Proposal Deadline",
      time: "Week 3",
      narrative: [
        {
          text: "You have collaborated with Alex to identify activities that can be delivered using existing resources.",
          when: {
            chose: {
              screenId: "2A",
              responseId: "C",
            },
          },
        },
        {
          text: "You have developed a preliminary proposal and gathered initial feedback.",
          when: {
            chose: {
              screenId: "2A",
              responseId: "D",
            },
          },
        },
        {
          text: "You have explored opportunities to adapt existing recreation programs.",
          when: {
            chose: {
              screenId: "2B",
              responseId: "B",
            },
          },
        },
        {
          text: "You have reviewed evidence-based interventions that could be adapted to Alvin College.",
          when: {
            chose: {
              screenId: "2B",
              responseId: "C",
            },
          },
        },
        {
          text: "You have developed practical demonstrations for your awareness campaign.",
          when: {
            chose: {
              screenId: "2C",
              responseId: "B",
            },
          },
        },
        {
          text: "Your initial activity challenge has helped generate student interest.",
          when: {
            chose: {
              screenId: "2C",
              responseId: "C",
            },
          },
        },
        {
          text: "Alex has identified available facilities and instructor support.",
          when: {
            chose: {
              screenId: "2D",
              responseId: "B",
            },
          },
        },
        {
          text: "You have negotiated potential adjustments to existing activity schedules.",
          when: {
            chose: {
              screenId: "2D",
              responseId: "C",
            },
          },
        },
        {
          text: "You've gathered useful information and identified potential resources, but there are still gaps in your understanding of the student population.",
        },
        {
          text: "You receive an email from Dr. Morgan reminding you that your intervention proposal is due Friday.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "We need to finalize your proposal so that we can begin preparing for the launch. I understand there are still things we don't know, but we'll have opportunities to make adjustments as we move forward.",
            },
          ],
          format: "email",
        },
        {
          characterId: "alex",
          lines: [
            {
              text: "We have enough capacity to support one main initiative. Whatever we choose, we'll need to work within our existing resources.",
            },
          ],
        },
      ],
      prompt: "Which intervention will you propose?",
      responses: [
        {
          id: "A",
          label:
            "Develop a personalized physical activity challenge in which students establish individual goals, track progress, and receive recognition for achieving milestones.",
          insight:
            "You are targeting self-regulation and reinforcement (Social Cognitive Theory). Sustaining motivation may be difficult when students encounter competing responsibilities.",
        },
        {
          id: "B",
          label:
            "Develop flexible, peer-led physical activity sessions offered at different times and locations throughout the week.",
          insight:
            "You are targeting observational learning and addressing environmental barriers (Social Cognitive Theory). Flexible peer-led programming depends on adequate volunteer capacity.",
        },
        {
          id: "C",
          label:
            "Develop structured beginner-friendly exercise workshops led by trained instructors to build students' physical activity skills and confidence.",
          insight:
            "You are targeting behavioral capability and self-efficacy (Social Cognitive Theory). Structured instruction may create scheduling barriers for some students.",
        },
        {
          id: "D",
          label:
            "Develop a digital education campaign featuring practical activity demonstrations, adaptable routines, and information about physical activity benefits.",
          insight:
            "You are targeting behavioral capability and outcome expectations (Social Cognitive Theory). Increasing knowledge and confidence may not independently produce behavior change.",
        },
      ],
    },
    "4A": {
      title: "Getting the Word Out",
      time: "Week 4",
      narrative: [
        {
          text: "Your team is finalizing activity locations, schedules, and student leadership responsibilities.",
          when: {
            interventionIs: "flexible-peer-led",
          },
        },
        {
          text: "Your team is finalizing online resources, exercise demonstrations, and adaptable activity routines.",
          when: {
            interventionIs: "digital-education",
          },
        },
        {
          text: "Your initiative is almost ready to launch. With one week remaining, your team needs to promote the program and generate interest among students.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "We can promote the initiative through the college newsletter, student emails, and social media channels.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "Honestly, a lot of students barely read campus emails. Sometimes a personal recommendation makes a bigger difference.",
            },
          ],
        },
      ],
      prompt: "How will you promote your initiative?",
      responses: [
        {
          id: "A",
          label:
            "Recruit student ambassadors from different campus communities to personally introduce students to the initiative.",
          insight:
            "You are leveraging interpersonal influences and social support. Peer recruitment may overlook students who are disconnected from established social networks.",
        },
        {
          id: "B",
          label:
            "Use official campus communication channels to promote the initiative's flexibility, accessibility, and potential health benefits.",
          insight:
            "You are targeting outcome expectations (Social Cognitive Theory) through health communication. Exposure to promotional messages does not necessarily lead to engagement.",
        },
        {
          id: "C",
          label:
            "Collaborate with academic departments to promote the initiative through classroom announcements and course communication platforms.",
          insight:
            "You are leveraging organizational-level influences (Social Ecological Model). This approach depends on cooperation from faculty and academic departments.",
        },
        {
          id: "D",
          label:
            "Host interactive promotional events in high-traffic campus locations where students can sample activities and learn more about the initiative.",
          insight:
            "You are supporting self-efficacy (Social Cognitive Theory) through hands-on experiences. Interactive events require additional staffing and may not reach students who spend limited time on campus.",
        },
      ],
      continuation: [
        {
          text: "You want to reach students who are not already physically active, but your recruitment time and resources are limited.",
        },
      ],
    },
    "4B": {
      title: "Ready, Set, Recruit!",
      time: "Week 4",
      narrative: [
        {
          text: "Your team is finalizing activity goals, progress-tracking tools, and milestone recognition.",
          when: {
            interventionIs: "personalized-challenge",
          },
        },
        {
          text: "Your team is finalizing class schedules, instructor responsibilities, and beginner-friendly activities.",
          when: {
            interventionIs: "structured-workshops",
          },
        },
        {
          text: "Your initiative is almost ready to launch. Alex has been helping coordinate resources at the recreation center, and several regular gym users have already expressed interest in participating.",
        },
        {
          text: "During a conversation with Alex and Maya, you realize that the way you promote your initiative could influence which students ultimately participate.",
        },
      ],
      dialogue: [
        {
          characterId: "alex",
          lines: [
            {
              text: "We've already got students asking when they can sign up. Some of our regulars are pretty enthusiastic and would probably help spread the word.",
            },
          ],
        },
        {
          characterId: "maya",
          lines: [
            {
              text: "I'd be interested, but whenever I see fitness programs advertised, everyone looks like they already know what they're doing. It makes me wonder whether I'd fit in.",
            },
          ],
        },
      ],
      prompt: "How will you introduce your initiative to students?",
      responses: [
        {
          id: "A",
          label:
            "Recruit enthusiastic recreation center members to serve as activity buddies and personally invite less-active students to participate.",
          insight:
            "You are targeting social support and observational learning (Social Cognitive Theory). Experienced peers can provide encouragement but may not always feel relatable to beginners.",
        },
        {
          id: "B",
          label:
            "Create promotional materials featuring students of varying fitness levels and emphasizing personal progress rather than athletic performance.",
          insight:
            "You are targeting self-efficacy (Social Cognitive Theory) through relatable role models and encouraging messaging. Greater confidence may increase interest without necessarily removing practical barriers.",
        },
        {
          id: "C",
          label:
            "Host introductory sessions where interested students can meet instructors, ask questions, and try activities before committing to the initiative.",
          insight:
            "You are targeting self-efficacy and behavioral capability (Social Cognitive Theory) through guided experiences. Introductory sessions require additional staff time and coordination.",
        },
        {
          id: "D",
          label:
            "Collaborate with academic departments and student organizations to directly recruit students who are not regularly involved in campus recreation programs.",
          insight:
            "You are prioritizing health equity and targeted recruitment. This may improve population reach but requires greater coordination across campus partners.",
        },
      ],
      continuation: [
        {
          text: "You have one week to recruit participants. You want to capitalize on the enthusiasm of existing gym users while making the initiative appealing to students with less physical activity experience.",
        },
      ],
    },
    "5": {
      title: "Launch Day!",
      time: "Week 5",
      narrative: [
        {
          text: "After four weeks of planning, your initiative is officially underway! Promotional materials are circulating, students are beginning to participate, and your campus partners are eager to see how things unfold.",
        },
        {
          text: "You receive an email from Dr. Morgan.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "Congratulations on getting everything up and running! The leadership team is interested in seeing what comes out of this initiative. We'll need some evidence of progress when we discuss next semester's funding.",
            },
          ],
          format: "email",
          subject: "Congratulations on the launch!",
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "I'm curious to see what students actually get out of this. I just hope we don't overwhelm everyone with surveys and paperwork.",
            },
          ],
        },
      ],
      prompt: "What information will you prioritize collecting?",
      responses: [
        {
          id: "A",
          label:
            "Track participation rates, repeat engagement, participant characteristics, and whether planned activities are being delivered.",
          insight:
            "You are prioritizing process evaluation, particularly reach and implementation fidelity. These measures indicate how the program is being delivered but not necessarily whether behavior is changing.",
        },
        {
          id: "B",
          label:
            "Conduct brief interviews and feedback surveys to understand students' experiences, satisfaction, and continued participation barriers.",
          insight:
            "You are prioritizing participant feedback and qualitative evaluation. These insights can guide adaptations but may not quantify the program's impact.",
        },
        {
          id: "C",
          label:
            "Collect physical activity data when students first enroll and again at the end of the semester to assess changes in their behavior.",
          insight:
            "You are prioritizing behavioral outcome evaluation using a pre-post design. This can identify changes over time but cannot independently establish causality.",
        },
        {
          id: "D",
          label:
            "Assess changes in students' confidence, motivation, and other theoretical constructs targeted by your selected intervention.",
          insight:
            "You are prioritizing theory-based evaluation by measuring changes in behavioral determinants. Improvements in these constructs do not necessarily indicate actual behavior change.",
          insightVariants: [
            {
              text: "Targeted constructs: Observational learning and social support",
              when: {
                interventionIs: "flexible-peer-led",
              },
            },
            {
              text: "Targeted constructs: Self-regulation and reinforcement",
              when: {
                interventionIs: "personalized-challenge",
              },
            },
            {
              text: "Targeted constructs: Self-efficacy and behavioral capability",
              when: {
                interventionIs: "structured-workshops",
              },
            },
            {
              text: "Targeted constructs: Behavioral capability and outcome expectations",
              when: {
                interventionIs: "digital-education",
              },
            },
          ],
        },
      ],
      continuation: [
        {
          text: "Your team has limited capacity to collect and analyze data while managing the initiative. Although you could measure several aspects of the program, you'll need to prioritize one main evaluation approach.",
        },
      ],
    },
    "6A": {
      title: "The Volunteers Are Exhausted",
      time: "Week 7",
      narrative: [
        {
          text: "Your peer-led physical activity sessions have been running for several weeks. Students appreciate the flexibility and social atmosphere, but with midterms approaching, some volunteers are struggling to balance their academic responsibilities with their commitments to the initiative.",
        },
        {
          text: "You're getting ready to leave your office when your phone buzzes.",
        },
      ],
      dialogue: [
        {
          characterId: "jordan",
          lines: [
            {
              text: "Hey! Do you have a minute? Midterms are kicking my butt right now.",
            },
            {
              text: "I really want to keep helping, but leading three sessions a week is becoming a lot. A couple of the other volunteers are feeling the same way.",
            },
          ],
          format: "text-message",
        },
        {
          characterId: "alex",
          lines: [
            {
              text: "I might be able to get a few of our instructors to help temporarily, but we'd need to work around their existing schedules.",
            },
          ],
        },
      ],
      prompt: "How will you respond?",
      responses: [
        {
          id: "A",
          label:
            "Recruit and train additional student volunteers to establish a rotating leadership schedule and distribute responsibilities.",
          insight:
            "You are strengthening community capacity and shared ownership. Recruiting and training additional volunteers requires an initial investment of time and resources.",
          consequence:
            "Responsibilities become more manageable through shared leadership.",
        },
        {
          id: "B",
          label:
            "Temporarily reduce the frequency of organized sessions and provide students with self-guided activities during exam season.",
          insight:
            "You are applying implementation adaptation to accommodate changing circumstances. Self-guided activities support self-regulation but may reduce interpersonal support.",
          consequence:
            "Volunteer pressure decreases while some activity opportunities remain available.",
        },
        {
          id: "C",
          label:
            "Use a portion of your remaining budget to provide small stipends to student leaders in exchange for continued involvement.",
          insight:
            "You are applying reinforcement (Social Cognitive Theory) to support volunteer retention. Financial incentives may encourage involvement but do not necessarily resolve time constraints.",
          consequence:
            "Stipends maintain involvement, but workload and budget concerns persist.",
        },
        {
          id: "D",
          label:
            "Accept Alex's offer to temporarily replace some peer-led sessions with instructor-led activities.",
          insight:
            "You are leveraging existing organizational resources to maintain program delivery. Professional instruction may improve consistency but reduce scheduling flexibility and peer ownership.",
          consequence:
            "Instructor support maintains delivery, but scheduling barriers reemerge.",
        },
      ],
      continuation: [
        {
          text: "You want to maintain the momentum of your initiative without overwhelming the volunteers who make it possible. Your remaining resources are limited, and recruiting additional volunteers could take time.",
        },
      ],
    },
    "6B": {
      title: "Losing Momentum",
      time: "Week 7",
      narrative: [
        {
          text: "Your physical activity challenge generated considerable excitement during its first few weeks. Students established personal activity goals, tracked their progress, and received recognition for reaching milestones.",
        },
        {
          text: "However, as the semester becomes busier, fewer students are consistently working toward their goals.",
        },
        {
          text: "During a conversation with Maya and Jordan, you gain some insight into what's happening.",
        },
      ],
      dialogue: [
        {
          characterId: "maya",
          lines: [
            {
              text: "I was doing pretty well at first, but then midterms came around and I stopped meeting my weekly goals. After missing them a few times, I kind of lost motivation to keep tracking my progress.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "Some of my friends are still really into the challenge. Others have stopped checking in altogether. Maybe we need something to get people excited about it again.",
            },
          ],
        },
      ],
      prompt: "How will you respond?",
      responses: [
        {
          id: "A",
          label:
            "Introduce personalized consultations to help struggling students reassess their goals and develop more realistic physical activity plans.",
          insight:
            "You are targeting self-efficacy and self-regulation (Social Cognitive Theory) through individualized support. Personalized consultations may be effective but are resource-intensive and difficult to scale.",
          consequence:
            "Individual consultations benefit some students, but the team struggles to meet demand.",
        },
        {
          id: "B",
          label:
            "Partner with Jordan to establish small accountability groups where students encourage one another, exchange strategies, and celebrate personal progress.",
          insight:
            "You are targeting observational learning and social support (Social Cognitive Theory). Peer encouragement can support engagement, but group participation requires ongoing coordination.",
          consequence:
            "Accountability groups generate renewed engagement and strengthen community ownership.",
        },
        {
          id: "C",
          label:
            "Redesign the challenge to recognize small, achievable milestones and allow students to accumulate progress at their own pace.",
          insight:
            "You are targeting self-efficacy and reinforcement (Social Cognitive Theory) through achievable goals and positive recognition. Smaller milestones may build confidence without necessarily producing substantial increases in physical activity.",
          consequence:
            "More students experience small successes without substantially increasing implementation costs.",
        },
        {
          id: "D",
          label:
            "Invest in a digital tracking platform that provides personalized reminders, progress visualizations, and automated encouragement.",
          insight:
            "You are supporting self-regulation (Social Cognitive Theory) through self-monitoring and feedback. Digital tools may improve engagement but require financial resources and may not address competing priorities.",
          consequence:
            "The digital platform simplifies tracking, but engagement improvements are modest and the remaining budget decreases.",
        },
      ],
      continuation: [
        {
          text: "You want to reengage students who are struggling without disrupting the experience of those who are making progress. Your remaining budget and staff capacity limit the changes you can introduce.",
        },
      ],
    },
    "6C": {
      title: "The Scheduling Problem",
      time: "Week 7",
      narrative: [
        {
          text: "Your exercise workshops have been running for several weeks. The instructors report that students who attend are becoming more comfortable with different exercises and developing their physical activity skills.",
        },
        {
          text: "However, attendance has started to decline, and several students have mentioned that the workshop times conflict with their academic and work responsibilities.",
        },
        {
          text: "You stop by the recreation center to discuss the situation with Alex.",
        },
      ],
      dialogue: [
        {
          characterId: "alex",
          lines: [
            {
              text: "The workshops themselves are going well. The problem is finding times that work for both students and instructors. Most of our evening slots are already booked.",
            },
          ],
        },
        {
          characterId: "maya",
          lines: [
            {
              text: "I really enjoyed the first workshop! I just can't justify staying on campus for another two hours waiting for the next one to start, especially on days when I have work.",
            },
          ],
        },
      ],
      prompt: "How will you respond?",
      responses: [
        {
          id: "A",
          label:
            "Replace some of the longer workshops with shorter instructional sessions offered at different times throughout the week.",
          insight:
            "You are addressing organizational-level barriers (Social Ecological Model) by adapting program delivery. Shorter sessions may improve accessibility but reduce instructional time.",
          consequence:
            "Shorter workshops improve accessibility without substantially increasing staffing costs.",
        },
        {
          id: "B",
          label:
            "Use a portion of your remaining budget to compensate instructors for offering additional evening and weekend workshops.",
          insight:
            "You are addressing environmental barriers (Social Cognitive Theory) by expanding opportunities for participation. Additional staffing expenses may limit long-term sustainability.",
          consequence:
            "Additional workshops attract students, but staffing expenses place pressure on the budget.",
        },
        {
          id: "C",
          label:
            "Maintain the existing workshop schedule while developing recorded demonstrations and self-guided materials for students who cannot attend.",
          insight:
            "You are supporting behavioral capability (Social Cognitive Theory) through accessible instructional resources. Independent learning provides fewer opportunities for personalized feedback and guided practice.",
          consequence:
            "Students appreciate recorded materials, but many struggle to remain engaged independently.",
        },
        {
          id: "D",
          label:
            "Collaborate with Alex and Jordan to train student volunteers to lead additional beginner-friendly workshops during gaps in the existing schedule.",
          insight:
            "You are building community capacity while supporting observational learning (Social Cognitive Theory). Volunteer-led instruction requires appropriate training and ongoing supervision.",
          consequence:
            "Trained volunteers expand availability, although continued supervision is necessary.",
        },
      ],
      continuation: [
        {
          text: "You recognize that the workshops are valuable to participating students, but scheduling conflicts may be preventing others from benefiting. You need to balance accessibility with instructional quality and staff availability.",
        },
      ],
    },
    "6D": {
      title: "Awareness Without Action",
      time: "Week 7",
      narrative: [
        {
          text: "Your digital education campaign has been running for several weeks. Your team has been sharing exercise demonstrations, practical tips for incorporating physical activity into daily routines, and information about the benefits of staying active.",
        },
        {
          text: "Although the campaign is receiving attention online, you begin to question whether students are applying what they learn.",
        },
        {
          text: "During a conversation with Jordan and Maya, you gain some additional perspective.",
        },
      ],
      dialogue: [
        {
          characterId: "jordan",
          lines: [
            {
              text: "People are liking and sharing our posts, which is great. But I'm not sure how many are actually doing the activities we're promoting.",
            },
          ],
        },
        {
          characterId: "maya",
          lines: [
            {
              text: "I've saved a bunch of your exercise videos. I keep telling myself I'll try them later, but I never really get around to it.",
            },
          ],
        },
      ],
      prompt: "How will you respond?",
      responses: [
        {
          id: "A",
          label:
            "Introduce weekly digital activity prompts that encourage students to schedule specific, achievable physical activities into their daily routines.",
          insight:
            "You are targeting self-regulation (Social Cognitive Theory) through action planning and goal-setting. Planning can help translate intentions into action but may not overcome environmental barriers.",
          consequence:
            "Students begin incorporating short periods of physical activity into their schedules.",
        },
        {
          id: "B",
          label:
            "Invest in producing more engaging, professionally developed exercise tutorials and interactive educational content.",
          insight:
            "You are strengthening behavioral capability (Social Cognitive Theory) through improved instructional resources. Greater knowledge and skills alone may not be sufficient to change behavior.",
          consequence:
            "Educational content improves, but evidence of behavioral change remains limited.",
        },
        {
          id: "C",
          label:
            "Recruit students with different lifestyles and activity levels to document how they incorporate physical activity into their everyday routines.",
          insight:
            "You are targeting observational learning and self-efficacy (Social Cognitive Theory) through relatable peer models. The effectiveness of modeling depends partly on whether students identify with the experiences presented.",
          consequence:
            "Relatable student experiences inspire previously inactive students to try activities.",
        },
        {
          id: "D",
          label:
            "Expand the digital campaign to include optional instructor-led virtual exercise sessions where students can receive real-time guidance and feedback.",
          insight:
            "You are targeting self-efficacy and behavioral capability (Social Cognitive Theory) through guided practice. Live sessions introduce additional staffing and scheduling requirements.",
          consequence:
            "Attendees benefit from guidance, but staffing and scheduling constraints limit reach.",
        },
      ],
      continuation: [
        {
          text: "Your campaign appears to be generating awareness and interest, but translating that interest into physical activity remains a challenge. You have limited resources to expand or modify the campaign before the semester ends.",
        },
      ],
    },
    "7A": {
      title: "A Little Extra Help",
      time: "Week 9",
      narrative: [
        {
          text: "Your recent adjustments have helped reduce pressure on volunteers and maintain activity opportunities.",
          when: {
            any: [
              {
                chose: {
                  screenId: "6A",
                  responseId: "A",
                },
              },
              {
                chose: {
                  screenId: "6A",
                  responseId: "B",
                },
              },
              {
                chose: {
                  screenId: "6A",
                  responseId: "C",
                },
              },
              {
                chose: {
                  screenId: "6A",
                  responseId: "D",
                },
              },
            ],
          },
        },
        {
          text: "Your recent adjustments have helped students regain motivation and reconnect with their personal activity goals.",
          when: {
            any: [
              {
                chose: {
                  screenId: "6B",
                  responseId: "A",
                },
              },
              {
                chose: {
                  screenId: "6B",
                  responseId: "B",
                },
              },
              {
                chose: {
                  screenId: "6B",
                  responseId: "C",
                },
              },
              {
                chose: {
                  screenId: "6B",
                  responseId: "D",
                },
              },
            ],
          },
        },
        {
          text: "Your recent adjustments have made workshops more accessible to students with competing responsibilities.",
          when: {
            any: [
              {
                chose: {
                  screenId: "6C",
                  responseId: "A",
                },
              },
              {
                chose: {
                  screenId: "6C",
                  responseId: "B",
                },
              },
              {
                chose: {
                  screenId: "6C",
                  responseId: "C",
                },
              },
              {
                chose: {
                  screenId: "6C",
                  responseId: "D",
                },
              },
            ],
          },
        },
        {
          text: "Your recent adjustments are encouraging students to put the campaign's recommendations into practice.",
          when: {
            any: [
              {
                chose: {
                  screenId: "6D",
                  responseId: "A",
                },
              },
              {
                chose: {
                  screenId: "6D",
                  responseId: "B",
                },
              },
              {
                chose: {
                  screenId: "6D",
                  responseId: "C",
                },
              },
              {
                chose: {
                  screenId: "6D",
                  responseId: "D",
                },
              },
            ],
          },
        },
        {
          text: "Your recent adjustments appear to be helping. Students are responding positively, and your campus partners are encouraged by the initiative's direction.",
        },
        {
          text: "Just when you thought your budget was nearly exhausted, Dr. Morgan invites you to her office with some unexpected news.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "An alumnus recently made a donation to support student wellness. Given the work you've been doing, I'd like to allocate $2,000 of that donation to your initiative. It's a one-time opportunity, so think carefully about how you use it.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "That's awesome! We could do so much with that money. Do you think we should focus on getting more students involved or making the experience better for the ones we already have?",
            },
          ],
        },
      ],
      prompt: "How will you allocate the additional $2,000?",
      responses: [
        {
          id: "A",
          label:
            "Invest in training student leaders and developing reusable program materials that can support the initiative beyond the current semester.",
          insight:
            "You are investing in community capacity building and program sustainability. These investments may generate long-term benefits without producing immediate increases in participation.",
          consequence:
            "Newly trained student leaders introduce additional student perspectives.",
        },
        {
          id: "B",
          label:
            "Purchase physical activity equipment and instructional resources to enhance the experience of students currently participating.",
          insight:
            "You are strengthening environmental facilitators (Social Cognitive Theory) by improving access to resources. These investments may primarily benefit students who are already engaged.",
          consequence:
            "Current participants appreciate the improved resources, but population reach remains limited.",
        },
        {
          id: "C",
          label:
            "Fund targeted outreach and accessibility improvements to engage students who have not yet participated in the initiative.",
          insight:
            "You are prioritizing health equity by addressing differences in access and participation. Expanding your reach may increase demands on existing program resources.",
          consequence:
            "Targeted outreach connects the team with previously underrepresented students.",
        },
        {
          id: "D",
          label:
            "Introduce additional participation incentives and milestone rewards to maintain student engagement through the end of the semester.",
          insight:
            "You are applying reinforcement (Social Cognitive Theory) to encourage continued participation. Sustaining engagement once the additional funding is exhausted may be challenging.",
          consequence:
            "Existing participants become more engaged, but the initiative attracts few additional less-active students.",
        },
      ],
      continuation: [
        {
          text: "With several weeks remaining in the semester, you have an opportunity to strengthen your initiative. However, there is no guarantee that additional funding will be available next semester.",
        },
      ],
    },
    "7B": {
      title: "One Last Opportunity",
      time: "Week 9",
      narrative: [
        {
          text: "Volunteer stipends have helped maintain involvement, but workload concerns and financial pressures remain.",
          when: {
            chose: {
              screenId: "6A",
              responseId: "C",
            },
          },
        },
        {
          text: "Instructor-led activities have maintained program delivery, but scheduling conflicts are limiting participation.",
          when: {
            chose: {
              screenId: "6A",
              responseId: "D",
            },
          },
        },
        {
          text: "Personalized consultations are helping some students, but your team is struggling to meet demand.",
          when: {
            chose: {
              screenId: "6B",
              responseId: "A",
            },
          },
        },
        {
          text: "The new tracking platform has simplified participation, but improvements in engagement have been modest.",
          when: {
            chose: {
              screenId: "6B",
              responseId: "D",
            },
          },
        },
        {
          text: "Additional workshops have expanded opportunities, but staffing expenses are straining your budget.",
          when: {
            chose: {
              screenId: "6C",
              responseId: "B",
            },
          },
        },
        {
          text: "Recorded demonstrations provide greater flexibility, but independent engagement remains limited.",
          when: {
            chose: {
              screenId: "6C",
              responseId: "C",
            },
          },
        },
        {
          text: "Improved educational content is receiving attention, but evidence of behavior change remains limited.",
          when: {
            chose: {
              screenId: "6D",
              responseId: "B",
            },
          },
        },
        {
          text: "Virtual exercise sessions are benefiting attendees, but staffing and scheduling constraints are limiting their reach.",
          when: {
            chose: {
              screenId: "6D",
              responseId: "D",
            },
          },
        },
        {
          text: "Despite your efforts to adapt the initiative, several challenges remain. Some students are benefiting from your program, but sustaining participation and reaching your intended population have proven more difficult than anticipated.",
        },
        {
          text: "Dr. Morgan invites you to her office to discuss the initiative's progress.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "I know things haven't gone exactly as planned, but that's understandable with a new initiative. An alumnus recently made a donation to support student wellness, and I'm willing to allocate $2,000 to help address some of these challenges.",
            },
          ],
        },
        {
          characterId: "alex",
          lines: [
            {
              text: "That could really help us out. But before we start spending, we should figure out whether we need to improve what we're already doing or change our approach altogether.",
            },
          ],
        },
      ],
      prompt: "How will you allocate the additional $2,000?",
      responses: [
        {
          id: "A",
          label:
            "Invest in additional staffing, training, and operational resources to improve the consistency and quality of your existing intervention.",
          insight:
            "You are strengthening implementation capacity and fidelity. Improving program delivery may not resolve a mismatch between the intervention and the population's needs.",
          consequence:
            "Program delivery improves, primarily benefiting existing participants.",
        },
        {
          id: "B",
          label:
            "Launch a renewed promotional campaign featuring student testimonials and participation incentives to rebuild momentum.",
          insight:
            "You are targeting outcome expectations and reinforcement (Social Cognitive Theory). Increased interest may not translate into sustained participation if existing barriers remain unresolved.",
          consequence:
            "Renewed promotion reengages some students, but less-active students remain underrepresented.",
        },
        {
          id: "C",
          label:
            "Conduct targeted student feedback sessions and use the findings to modify components of your intervention before the semester ends.",
          insight:
            "You are applying formative evaluation and participatory program adaptation. Gathering feedback and implementing changes leaves less time to observe their effects.",
          consequence: "Feedback reveals previously overlooked barriers.",
        },
        {
          id: "D",
          label:
            "Collaborate with campus partners to pilot alternative activity options specifically designed for students who have been unable to participate.",
          insight:
            "You are addressing health equity through targeted intervention adaptation. Introducing alternative activities may stretch existing resources and complicate evaluation.",
          consequence:
            "Alternative activity options introduce perspectives from students who previously struggled to participate.",
        },
      ],
      continuation: [
        {
          text: "With only several weeks remaining in the semester, you have an opportunity to address your initiative's shortcomings. Dr. Morgan makes it clear that continued funding next semester will depend partly on what your team learns and accomplishes during the remainder of this semester.",
        },
      ],
    },
    "8A": {
      title: "A Voice You Haven't Heard",
      time: "Week 12",
      narrative: [
        {
          text: "Newly trained student leaders have introduced you to students outside your existing networks.",
          when: {
            chose: {
              screenId: "7A",
              responseId: "A",
            },
          },
        },
        {
          text: "Targeted outreach has helped you connect with previously underrepresented students.",
          when: {
            chose: {
              screenId: "7A",
              responseId: "C",
            },
          },
        },
        {
          text: "Your recent feedback sessions have uncovered barriers that were previously overlooked.",
          when: {
            chose: {
              screenId: "7B",
              responseId: "C",
            },
          },
        },
        {
          text: "Piloting alternative activity options has helped you connect with students who previously struggled to participate.",
          when: {
            chose: {
              screenId: "7B",
              responseId: "D",
            },
          },
        },
        {
          text: "Your recent investments have helped you connect with students who were previously underrepresented in your initiative. Although you are encouraged by the progress you've made, these conversations reveal that some students continue to face barriers you hadn't fully considered.",
        },
        {
          text: "While meeting with Maya, she shares something that makes you reconsider aspects of your approach.",
        },
      ],
      dialogue: [
        {
          characterId: "maya",
          lines: [
            {
              text: "I've talked to some other commuter students about your initiative. A lot of them want to be more active, but between commuting, working, and taking care of their families, it's just not something they have much time or energy for.",
            },
            {
              text: "I think sometimes we assume everyone has the same opportunities to be active. That's not really the case.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "That's a good point. Most of the students I regularly interact with live on or near campus. There are probably a lot of experiences we're missing.",
            },
          ],
        },
      ],
      prompt: "How will you respond to these newly identified barriers?",
      responses: [
        {
          id: "A",
          label:
            "Collaborate with commuter students to develop and pilot small adaptations that accommodate their schedules and responsibilities.",
          insight:
            "You are applying participatory program adaptation and addressing health equity. Late-stage modifications may improve accessibility but leave limited time to evaluate their effectiveness.",
          consequence:
            "Student-informed adaptations improve accessibility and generate encouraging results.",
        },
        {
          id: "B",
          label:
            "Maintain the current intervention while documenting the newly identified barriers and developing recommendations for next semester.",
          insight:
            "You are balancing implementation fidelity with continuous quality improvement. Preserving consistency supports evaluation but leaves some immediate needs unaddressed.",
          consequence:
            "The initiative maintains consistent delivery, but several needs remain unaddressed.",
        },
        {
          id: "C",
          label:
            "Develop practical resources that help students incorporate short periods of physical activity into their existing routines, both on and off campus.",
          insight:
            "You are targeting behavioral capability and self-regulation (Social Cognitive Theory). Practical strategies can support behavior change but may not resolve broader structural barriers.",
          consequence:
            "Practical resources help some students, while structural barriers persist.",
        },
        {
          id: "D",
          label:
            "Convene a meeting with campus leadership and student representatives to explore longer-term organizational changes that could improve physical activity opportunities.",
          insight:
            "You are addressing organizational-level influences (Social Ecological Model). Institutional changes may create sustainable opportunities but often extend beyond a single intervention period.",
          consequence:
            "Leadership begins exploring institutional solutions, but these cannot be implemented before the final evaluation.",
        },
      ],
      continuation: [
        {
          text: "With only a few weeks remaining before your final evaluation, you must decide how to respond to this feedback. Your team has limited capacity to introduce major changes while continuing to deliver the existing initiative.",
        },
      ],
    },
    "8B": {
      title: "The Same Familiar Faces",
      time: "Week 12",
      narrative: [
        {
          text: "Your investment in equipment and instructional resources has improved the experience of existing participants.",
          when: {
            chose: {
              screenId: "7A",
              responseId: "B",
            },
          },
        },
        {
          text: "Additional participation incentives have helped maintain engagement among current participants.",
          when: {
            chose: {
              screenId: "7A",
              responseId: "D",
            },
          },
        },
        {
          text: "Investments in staffing and operational resources have improved program delivery and consistency.",
          when: {
            chose: {
              screenId: "7B",
              responseId: "A",
            },
          },
        },
        {
          text: "Your renewed promotional campaign has generated interest and brought some former participants back into the initiative.",
          when: {
            chose: {
              screenId: "7B",
              responseId: "B",
            },
          },
        },
        {
          text: "Your initiative is approaching the end of its first semester. Although several students have benefited from the program, Alex brings something to your attention that makes you reconsider whether you are accomplishing your original mission.",
        },
      ],
      dialogue: [
        {
          characterId: "alex",
          lines: [
            {
              text: "It's great seeing students engage with the initiative, but I'm recognizing a lot of the same faces. Some of these students were already pretty active before the program started.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "I mean, it's still a good thing that people are participating, right? But I guess we originally wanted to help students who weren't getting much physical activity in the first place.",
            },
          ],
        },
      ],
      prompt: "How will you respond?",
      responses: [
        {
          id: "A",
          label:
            "Continue supporting existing participants while encouraging them to personally invite friends who are less physically active.",
          insight:
            "You are leveraging interpersonal influences and social support (Social Ecological Model). Recruitment through existing social networks may continue to overlook isolated students.",
          consequence:
            "Personal invitations attract some less-active students, but existing social networks limit reach.",
        },
        {
          id: "B",
          label:
            "Partner with academic advisors and commuter student services to introduce accessible entry points into your initiative for less-active students.",
          insight:
            "You are promoting health equity through targeted outreach and organizational collaboration. Expanding participation late in the semester limits the time available to assess behavioral outcomes.",
          consequence:
            "New campus partnerships connect less-active students with accessible activity opportunities.",
        },
        {
          id: "C",
          label:
            "Expand general campus promotion to maximize participation during the remaining weeks of the semester.",
          insight:
            "You are applying health communication strategies to increase population reach. Broad promotion may increase participation without reaching those with the greatest need.",
          consequence:
            "General participation increases, but most new participants are already active.",
        },
        {
          id: "D",
          label:
            "Focus on retaining current participants while investigating why less-active students have not engaged, using the findings to inform next semester's initiative.",
          insight:
            "You are applying formative evaluation to inform future program improvements. This supports evidence-informed planning but postpones changes to current accessibility.",
          consequence:
            "Existing engagement continues and new insights inform future planning, but current population reach remains limited.",
        },
      ],
      continuation: [
        {
          text: "You realize that participation alone may not reflect whether your initiative is reaching its intended population. With only a few weeks remaining before your final evaluation, you must decide where to focus your remaining efforts.",
        },
      ],
    },
    "9A": {
      title: "The Results Are In!",
      time: "Week 15",
      narrative: [
        {
          text: "The semester is coming to an end, and it's time to evaluate your initiative. Your recent efforts to improve accessibility and reach less-active students have generated encouraging results.",
        },
        {
          text: "As you prepare for your final meeting with campus leadership, you reflect on what your team has accomplished, the challenges you encountered, and the limitations of your evaluation findings.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "I've heard some encouraging things about your initiative. The leadership team is interested in learning more about what you've accomplished and whether this is something we should continue supporting.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "We've come a long way since the beginning of the semester. I just hope leadership understands how much work went into making this happen.",
            },
          ],
        },
      ],
      prompt: "How will you present your findings?",
      responses: [
        {
          id: "A",
          label:
            "Present the evaluation findings alongside their limitations, implementation challenges, and evidence-informed recommendations for improvement.",
          insight:
            "You are applying transparent evaluation reporting and evidence-informed decision-making. Acknowledging limitations strengthens credibility and supports continuous improvement.",
          consequence:
            "Leadership appreciates your transparency and professional judgment.",
        },
        {
          id: "B",
          label:
            "Center your presentation on student testimonials and personal experiences, using your evaluation findings to provide additional context.",
          insight:
            "You are using storytelling to communicate the human impact of an intervention. Individual experiences provide valuable context but may not represent the broader population.",
          consequence:
            "Student experiences resonate with leadership, although additional evidence is requested.",
        },
        {
          id: "C",
          label:
            "Compare your initiative's accomplishments with its original objectives and present a realistic plan for strengthening the program next semester.",
          insight:
            "You are applying objectives-based evaluation and sustainability planning. Future recommendations should remain consistent with the strength and limitations of the available evidence.",
          consequence:
            "Leadership recognizes your strategic approach and supports continued implementation.",
        },
        {
          id: "D",
          label:
            "Emphasize the initiative's strongest results and use the presentation primarily to advocate for expanded funding and campus-wide implementation.",
          insight:
            "You are using evaluation findings for health promotion advocacy. Selective reporting may create unrealistic expectations about an intervention's effectiveness or readiness for expansion.",
          consequence:
            "Leadership questions whether the available evidence justifies immediate expansion.",
        },
      ],
      evaluationFindings: {
        process: [
          {
            text: "Key findings: Participation and repeat engagement improved following program adaptations. Available participant characteristics suggest that the initiative reached a broader range of students.",
          },
          {
            text: "Limitation: You cannot determine whether students' overall physical activity levels increased.",
          },
        ],
        "participant-experiences": [
          {
            text: "Key findings: Student feedback indicates positive experiences, reduced perceived barriers, and appreciation for the initiative's adaptations.",
          },
          {
            text: "Limitation: You cannot determine how representative these experiences are of the broader student population.",
          },
        ],
        "behavioral-outcome": [
          {
            text: "Key findings: Students with completed baseline and follow-up assessments report encouraging increases in physical activity.",
          },
          {
            text: "Limitation: You cannot establish that the initiative alone caused these improvements, and students lost to follow-up may have had different experiences.",
          },
        ],
        "theory-based": [
          {
            text: "Key findings: Students demonstrate improvements in the behavioral determinants targeted by your selected intervention.",
          },
          {
            text: "Limitation: Improvements in behavioral determinants do not necessarily establish changes in physical activity behavior.",
          },
        ],
      },
      afterFindings: [
        {
          text: "You have been allocated 15 minutes to present your evaluation findings to campus leadership. Your presentation could influence future funding, institutional support, and the continuation of your initiative.",
        },
      ],
    },
    "9B": {
      title: "A Work in Progress",
      time: "Week 15",
      narrative: [
        {
          text: "The semester is coming to an end, and you begin reviewing your evaluation findings. Your initiative has benefited some students, and several of your adaptations have shown promise. However, challenges with accessibility, sustained engagement, and reaching your intended population remain.",
        },
        {
          text: "As you prepare for your final presentation to campus leadership, you find yourself wondering how to communicate these mixed results.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "Not every initiative achieves everything it sets out to accomplish in its first semester. What I'd like to understand is what's working, what isn't, and whether there's enough potential to justify continued investment.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "I know we didn't reach everyone we wanted to, but I've seen students benefit from this. It would be a shame to lose everything we've built.",
            },
          ],
        },
      ],
      prompt: "How will you present your findings?",
      responses: [
        {
          id: "A",
          label:
            "Present both the initiative's accomplishments and shortcomings, proposing specific modifications and a revised evaluation plan for next semester.",
          insight:
            "You are applying continuous quality improvement and evidence-informed decision-making. Mixed findings can help identify opportunities for strengthening an intervention.",
          consequence:
            "Leadership appreciates your transparency and improvement plan.",
        },
        {
          id: "B",
          label:
            "Focus your presentation on the experiences of students who benefited and advocate for maintaining the initiative in its current form for another semester.",
          insight:
            "You are using participant experiences to advocate for program continuation. Positive individual experiences may not justify maintaining an intervention without addressing its limitations.",
          consequence:
            "Leadership questions continuing the intervention without modifications.",
        },
        {
          id: "C",
          label:
            "Recommend temporarily pausing implementation to conduct a more comprehensive needs assessment and redesign the intervention.",
          insight:
            "You are returning to the planning phase to strengthen intervention relevance. Pausing implementation may improve future programming but risks losing existing momentum.",
          consequence:
            "Leadership respects your recommendation but remains uncertain about future funding.",
        },
        {
          id: "D",
          label:
            "Recommend continuing the most promising components of the initiative on a smaller scale while testing targeted improvements.",
          insight:
            "You are applying iterative program development and strategic resource allocation. Smaller-scale implementation allows further refinement but limits immediate population reach.",
          consequence:
            "Leadership supports a smaller-scale approach that manages financial risk.",
        },
      ],
      evaluationFindings: {
        process: [
          {
            text: "Key findings: Participation fluctuated throughout the semester. Some program adaptations improved engagement, but available participant characteristics suggest that several groups of less-active students remain underrepresented.",
          },
          {
            text: "Limitation: Participation and retention data cannot establish whether students became more physically active.",
          },
        ],
        "participant-experiences": [
          {
            text: "Key findings: Several students report positive experiences, while others describe persistent barriers related to time, accessibility, and motivation.",
          },
          {
            text: "Limitation: Feedback may not fully represent students who disengaged or never participated.",
          },
        ],
        "behavioral-outcome": [
          {
            text: "Key findings: Some students who completed both assessments report increases in physical activity, while others report little or no change.",
          },
          {
            text: "Limitation: Incomplete follow-up data and the absence of a comparison group limit conclusions about effectiveness.",
          },
        ],
        "theory-based": [
          {
            text: "Key findings: Improvements are observed in some of the targeted behavioral determinants, but progress is inconsistent across participants.",
          },
          {
            text: "Limitation: Changes in behavioral determinants do not establish whether students became more physically active.",
          },
        ],
      },
      afterFindings: [
        {
          text: "Campus leadership will use your presentation to help determine whether the initiative should receive continued support. You want to demonstrate its value while acknowledging that there is still room for improvement.",
        },
      ],
    },
    "9C": {
      title: "Facing the Results",
      time: "Week 15",
      narrative: [
        {
          text: "The semester is coming to an end, and the evaluation findings are not what you had hoped for. Despite several attempts to adapt your initiative, participation among less-active students remains limited, and many of the original barriers persist.",
        },
        {
          text: "You begin to wonder whether the initiative will receive enough support to continue next semester.",
        },
        {
          text: "Before your final presentation to campus leadership, you meet with Dr. Morgan and Alex.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "I know these aren't the results we were hoping for. Leadership will have some difficult questions about how our resources were used and whether continuing this initiative is the best investment for our students.",
            },
          ],
        },
        {
          characterId: "alex",
          lines: [
            {
              text: "We may not have accomplished everything we wanted to, but we've learned quite a bit about what makes it difficult for students to participate. I wouldn't want that knowledge to go to waste.",
            },
          ],
        },
      ],
      prompt: "How will you present your findings?",
      responses: [
        {
          id: "A",
          label:
            "Acknowledge the limited results and recommend integrating useful components of the initiative into existing campus wellness services rather than maintaining a standalone program.",
          insight:
            "You are applying program integration and sustainability planning. Integrating resources into existing services may preserve benefits but reduce the initiative's visibility and independence.",
          consequence:
            "Leadership recognizes an opportunity to preserve useful resources without financing a separate initiative.",
        },
        {
          id: "B",
          label:
            "Emphasize the challenges encountered during implementation and request an additional semester to deliver the existing intervention more consistently.",
          insight:
            "You are considering implementation fidelity when interpreting evaluation findings. Additional implementation time may not resolve limitations in the intervention's original design.",
          consequence:
            "Leadership questions whether additional time would produce different results.",
        },
        {
          id: "C",
          label:
            "Present the limited results and recommend discontinuing the initiative, documenting the lessons learned to inform future campus health promotion efforts.",
          insight:
            "You are applying responsible program termination and knowledge translation. Discontinuing an intervention can preserve resources for more promising strategies.",
          consequence:
            "Leadership respects the responsible recommendation but remains uncertain about future initiatives.",
        },
        {
          id: "D",
          label:
            "Present the findings as lessons from an initial pilot and propose a redesigned, smaller-scale intervention with clearer objectives and measurable milestones.",
          insight:
            "You are applying iterative intervention development and evidence-informed planning. A redesigned pilot provides an opportunity to test improvements before committing additional resources.",
          consequence:
            "Leadership considers supporting a smaller, redesigned pilot.",
        },
      ],
      evaluationFindings: {
        process: [
          {
            text: "Key findings: Participation and retention remained limited despite several program adaptations. Available participant characteristics suggest that the initiative struggled to engage its intended population.",
          },
          {
            text: "Limitation: Low participation does not establish whether the intervention benefited the students who remained engaged.",
          },
        ],
        "participant-experiences": [
          {
            text: "Key findings: Some students appreciated the initiative, but feedback frequently identified unresolved barriers related to accessibility, scheduling, and competing responsibilities.",
          },
          {
            text: "Limitation: Participant experiences alone cannot establish the extent of behavior change.",
          },
        ],
        "behavioral-outcome": [
          {
            text: "Key findings: Available baseline and follow-up assessments indicate limited overall improvements in physical activity among respondents.",
          },
          {
            text: "Limitation: Low participation, incomplete follow-up, and the absence of a comparison group limit conclusions about intervention effectiveness.",
          },
        ],
        "theory-based": [
          {
            text: "Key findings: Available assessments suggest limited improvements in the behavioral determinants targeted by your intervention.",
          },
          {
            text: "Limitation: The findings do not establish whether limited improvements resulted from intervention design, implementation challenges, or external circumstances.",
          },
        ],
      },
      afterFindings: [
        {
          text: "You have 15 minutes to present your findings to campus leadership. You must decide whether to advocate for continued implementation, propose a different direction, or recommend ending the initiative in its current form.",
        },
      ],
    },
    "10A": {
      title: "Looking Ahead",
      time: "Week 16",
      narrative: [
        {
          text: "You've officially completed your first semester of implementing a health promotion initiative at Alvin College. Throughout the semester, you've navigated unexpected challenges, managed limited resources, and learned more about the needs of your student population.",
        },
        {
          text: "Following your evaluation presentation, Dr. Morgan invites you to one final meeting to discuss what comes next.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "Your findings are encouraging, and leadership is interested in building on what you've accomplished.",
              when: {
                any: [
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "A",
                    },
                  },
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "B",
                    },
                  },
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "C",
                    },
                  },
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "D",
                    },
                  },
                ],
              },
            },
            {
              text: "Although there are areas that need improvement, leadership believes there's enough potential to continue supporting your work.",
              when: {
                any: [
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "A",
                    },
                  },
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "B",
                    },
                  },
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "C",
                    },
                  },
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "D",
                    },
                  },
                ],
              },
            },
            {
              text: "While the initial initiative fell short of its objectives, leadership sees value in your proposed new direction and is willing to support a more focused approach.",
              when: {
                any: [
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "A",
                    },
                  },
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "B",
                    },
                  },
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "C",
                    },
                  },
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "D",
                    },
                  },
                ],
              },
            },
            {
              text: "The leadership team sees potential in your work and is interested in supporting its continuation. However, we can't guarantee additional funding every semester. We need a plan that makes sense for the college in the long run.",
            },
          ],
        },
        {
          characterId: "alex",
          lines: [
            {
              text: "I'd love to continue being involved, but we'll need to establish clear responsibilities. We can't keep relying on everyone taking on extra work indefinitely.",
            },
          ],
        },
        {
          characterId: "jordan",
          lines: [
            {
              text: "I'm excited to see where this goes! But eventually, I'm going to graduate. We should probably think about who's going to carry this forward.",
            },
          ],
        },
      ],
      prompt: "What will you recommend for the future of the initiative?",
      responses: [
        {
          id: "A",
          label:
            "Pursue external grants and sponsorships to expand the initiative and hire dedicated staff to oversee its implementation.",
          insight:
            "You are pursuing financial sustainability through resource diversification. External funding can support expansion but may be temporary or uncertain.",
          consequence:
            "External funding opportunities are pursued, but approval remains uncertain.",
        },
        {
          id: "B",
          label:
            "Integrate the initiative's most promising components into existing campus wellness services, with designated staff responsibilities and ongoing evaluation.",
          insight:
            "You are applying institutionalization to support program sustainability. Embedding activities into existing organizational structures can reduce dependence on temporary funding and individual champions.",
          consequence:
            "Campus departments share responsibilities and establish a foundation for continued improvement.",
        },
        {
          id: "C",
          label:
            "Transfer primary responsibility for the initiative to student organizations while providing reusable materials and leadership training.",
          insight:
            "You are strengthening community ownership and capacity building. Student-led sustainability may be affected by leadership turnover and competing academic responsibilities.",
          consequence:
            "Student organizations continue supporting the initiative, but leadership turnover and volunteer capacity create uncertainty.",
        },
        {
          id: "D",
          label:
            "Use the college's initial commitment to rapidly expand the initiative across campus, with the intention of securing additional resources as participation grows.",
          insight:
            "You are pursuing intervention scale-up to increase population reach. Expanding before securing adequate implementation capacity may compromise program quality and sustainability.",
          consequence:
            "Expansion outpaces staffing and financial resources, eventually resulting in program suspension.",
        },
      ],
      continuation: [
        {
          text: "You have one final opportunity to shape the future of your initiative. Campus leadership is open to your recommendations, but the long-term success of the program will depend on how it is supported, managed, and sustained.",
        },
      ],
    },
    "10B": {
      title: "A Second Chance?",
      time: "Week 16",
      narrative: [
        {
          text: "Your first semester of implementing a health promotion initiative at Alvin College has officially come to an end. Although your initiative has provided valuable experiences and lessons, campus leadership remains uncertain about committing additional resources.",
        },
        {
          text: "Dr. Morgan invites you to one final meeting to discuss your options.",
        },
      ],
      dialogue: [
        {
          characterId: "morgan",
          lines: [
            {
              text: "Your results are encouraging, but leadership isn't convinced that we're ready to expand at the scale you've proposed.",
              when: {
                any: [
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "A",
                    },
                  },
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "B",
                    },
                  },
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "C",
                    },
                  },
                  {
                    chose: {
                      screenId: "9A",
                      responseId: "D",
                    },
                  },
                ],
              },
            },
            {
              text: "Leadership recognizes that some students have benefited, but there are still concerns about committing additional resources.",
              when: {
                any: [
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "A",
                    },
                  },
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "B",
                    },
                  },
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "C",
                    },
                  },
                  {
                    chose: {
                      screenId: "9B",
                      responseId: "D",
                    },
                  },
                ],
              },
            },
            {
              text: "Although we've learned from this experience, leadership needs a clearer justification before investing in another physical activity initiative.",
              when: {
                any: [
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "A",
                    },
                  },
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "B",
                    },
                  },
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "C",
                    },
                  },
                  {
                    chose: {
                      screenId: "9C",
                      responseId: "D",
                    },
                  },
                ],
              },
            },
            {
              text: "Leadership hasn't ruled out supporting future physical activity initiatives, but we aren't prepared to commit additional funding right now. We'd need a compelling reason to reconsider.",
            },
          ],
        },
        {
          characterId: "alex",
          lines: [
            {
              text: "We still have some existing resources we could work with. Whatever happens next, I think we need to be realistic about what we can accomplish.",
            },
          ],
        },
        {
          characterId: "maya",
          lines: [
            {
              text: "I hope the college doesn't give up on this entirely. There are still students like me who want to be more active. Maybe we just need to approach things differently.",
            },
          ],
        },
      ],
      prompt: "What will you recommend moving forward?",
      responses: [
        {
          id: "A",
          label:
            "Seek external funding to relaunch the initiative with additional resources, staffing, and an expanded implementation period.",
          insight:
            "You are pursuing resource mobilization to strengthen implementation capacity. Additional funding may not resolve weaknesses in intervention design or population alignment.",
          consequence:
            "External funding does not materialize, and the initiative cannot be relaunched as proposed.",
        },
        {
          id: "B",
          label:
            "Form a working group of students and campus partners to revisit the needs assessment and develop a low-cost pilot using existing campus resources.",
          insight:
            "You are applying participatory planning and iterative intervention development. A smaller pilot allows you to test improvements before committing substantial resources.",
          consequence:
            "Students and campus partners develop a financially realistic pilot that earns leadership's approval.",
        },
        {
          id: "C",
          label:
            "Recommend formally concluding the initiative while transferring useful materials, evaluation findings, and recommendations to existing campus wellness departments.",
          insight:
            "You are applying responsible program termination and knowledge translation. Preserving lessons and resources can benefit future initiatives even when the original program ends.",
          consequence:
            "The original initiative concludes, but its resources and findings inform future campus wellness planning.",
        },
        {
          id: "D",
          label:
            "Negotiate with campus leadership to continue a limited version of the existing intervention for another semester using available staff and volunteer resources.",
          insight:
            "You are applying resource optimization and program adaptation. Continuing with limited capacity may preserve existing benefits but leave important barriers unresolved.",
          consequence:
            "Leadership agrees to a limited continuation, although capacity constraints and accessibility barriers remain.",
        },
      ],
      continuation: [
        {
          text: "You may not have the resources to continue your initiative as originally envisioned, but you still have an opportunity to influence the future of physical activity promotion at Alvin College.",
        },
      ],
    },
  },
} satisfies AuthoredScenarioContent;
