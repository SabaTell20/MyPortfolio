import React from "react";
import "./Reflections.css";

export default function Reflections() {
  const reflections = [
    {
      date: "Tuesday 14/10",
      type: "Lecture",
      text: "Today was our second lecture of the semester, we started off by discussing the 10 knowledge areas in project management and how each one is important to take into consideration while working on a project. We also discussed other topics such as project stakeholder project management knowledge areas, and what makes a project successful. At the end of the lecture, we introduced what a portfolio is and accordingly discussed that an academic portfolio for each student will be required for this course. I believe that the idea of creating a personal portfolio it’s not only beneficial for this course, but can also be utilized in many different ways in the future, such as posting it onto my LinkedIn account or sharing it when applying to jobs."},
    {
      date: "Thursday 16/10",
      type: "Blended",
      text: "Today was our first blended lecture where our professor posted a video about the 10 knowledge areas in project management. It was very helpful to go into more details about each knowledge area and understand it more. I’m looking forward to the upcoming blended lectures to see what else we can learn through videos."},
    {
      date: "Sunday 19/10",
      type: "Lecture",
      text: "Today we concluded the chapter we’re going through the hierarchy of portfolios programs and projects and what each one really means. We also went through some repeated ideas, including the role of our project, manager, their job description, and their skills. Overall, I learned a lot from this chapter and enjoy taking an introduction for the course that seems to be very interesting and beneficial."},
    {
      date: "Tuesday 21/10",
      type: "Lecture",
      text: "In today’s lecture, we covered Chapter Two, which focused on the systems approach and how it applies to project management. We discussed the three-sphere model for systems management, which includes the business, organization, and technology spheres, and how they all work together to ensure a project’s success. The lecture also included valuable advice for young professionals entering the field and an overview of how organizations function through the four frames of organizations: structural, human resources, political, and symbolic. Additionally, we explored what can go wrong in projects when these aspects are not properly managed, as well as the importance of organizational structure and culture. One of the key takeaways for me was understanding how crucial top management commitment and clear organizational standards are for achieving project goals. I found this session very informative and eye-opening, as it gave me a deeper understanding of how organizations operate and the environment in which projects are managed."},
    {
      date: "Thursday 23/10",
      type: "Blended",
      text: "For our second blended lecture we had a video about the waterfall model, even though we will go through it in class, the video incorporated new ideas and new aspects that won’t be discussed before. I find it very important to go into the details of the waterfall model to get a clear image of how it works, and how it is implemented in the real word."},
    {
      date: "Sunday 26/10",
      type: "Lecture",
      text: "Today we continued with chapter 2, and we finished the majority of it chapter 2 discusses the system approach, or understanding, organization, their structure and their culture. We also discussed the importance of top management, commitment, and organizational commitment. Several new ideas in project management that enlighten me. We also went through the product lifecycle and briefly discussed. The difference between the waterfall model, and the spiral model. This lecture was a combination of both very new concepts that I haven’t seen before and several old concepts that have been revised for me."},
    {
      date: "Sunday 2/11",
      type: "Lecture",
      text: "During today’s lecture, we discussed project and product life cycles and how they differ from one another. We also explored several project development models, including the Waterfall, Spiral, Prototyping, and Rapid Application Development (RAD) models. Each model has its own strengths and is suitable for different types of projects depending on their complexity, flexibility, and goals. I found it interesting to learn how these models guide the flow of project activities from initiation to completion and how choosing the right model can greatly impact project success. This lecture helped me better understand the structured processes behind project execution and gave me insight into how theoretical models translate into real-world project management practices."},
    {
      date: "Tuesday 4/11",
      type: "Lecture",
      text: "After finalizing chapter 2 And talked about all the aspects of project management and information technology context, we started covering Chapter 3, which helped me understand how systems are developed in an organized way through planning, analysis, and design. I learned that good planning is important because it helps identify opportunities, choose the right method, and reduce future problems. The PIECES framework showed me how to evaluate system issues clearly, while flowcharts and diagrams made complex processes easier to understand. Overall, the chapter showed me that focusing on user goals is essential for building effective systems."
    },
    {
      date: "Thursday 6/11",
      type: "Blended",
      text: "For our third video, it was an introduction to scrum. Personally I understand scrum pretty well, so this video acted as a revision for me only."
    },
    {
      date: "Sunday 9/11",
      type: "Lecture",
      text: "In this lecture, we finalized chapter 3, and went into chapter 4, which discusses entity relationship diagrams. Even though this is a concept, we took several times during our university years, I still found it crucial to focus and try to understand every aspect of an relationship diagram so I can implement it in my graduation project."
    },
    {
      date: "Tuesday 11/11",
      type: "Absent",
      text: "I wasn’t present for this lecture unfortunately, but I look forward to trying to understand what my peers took in class."
    },
    {
      date: "Thursday 13/11",
      type: "Blended",
      text: "Today’s blended lecture covered floor charts yet again it was interesting going over them and learning new things."
    },
    {
      date: "Tuesday 25/11",
      type: "Lecture",
      text: "After doing well in my midterm exam, and a week and a half of no lectures. I was excited to get back to learning more about project management in this lecture we started talking about what analysis which is a tool I will start using more in my day-to-day life."
    },
    {
      date: "Thursday 27/11",
      type: "Blended",
      text: "For this blended lecture I felt like it was a change instead of learning how to use a tool in the concept of project management. The video showed how to do a swot analysis on yourself. I found it really interesting and even tried it on myself which helped me evaluate myself and find out new things I didn’t know before about me."
    },
    {
      date: "Sunday 30/11",
      type: "Lecture",
      text: "Today we continued talking about swot analysis I don’t feel like there’s anything new I need to reflect on, but I still find this tool very essential and helpful."
    },
    {
      date: "Tuesday 2/12",
      type: "Lecture",
      text: "Today we covered a concept we previously took in the course of software engineering, critical paths. Even though we previously covered this concept, looking at it in specific from a project management point of view felt different in some ways and helped me understand the concept even better in specific."
    },
    {
      date: "Thursday 4/12",
      type: "Blended",
      text: "Through the video on critical paths, I was able to clearly understand how project activities are sequenced and how delays in critical tasks directly affect the overall project timeline. The visual explanation helped simplify a complex concept and reinforced the importance of accurate planning and scheduling in successful project management."
    },
    {
      date: "Sunday 7/12",
      type: "Lecture",
      text: "In today’s lecture we talked about AI in project management I personally find it critical to talk about AI in any field so this lecture was really important to me. We also finished covering AI in project management practices."
    },
    {
      date: "Thursday 11/12",
      type: "Blended",
      text: " for a change today our professor posted an article. I read this article, and it is about Dr. Mike Clayton’s professional journey and insights into the project management industry. The article profiles Dr. Clayton, a pioneer in project management who didn’t originally plan to enter the field but eventually became a highly respected thought leader, educator, and mentor in the discipline. It explores how he developed his career, the evolution of project management over the years, and his perspectives on what makes effective project professionals. He emphasizes the importance of adaptability, continuous learning, and the human skills needed to succeed. The piece also looks at future challenges and opportunities in the field, highlighting the ongoing need for professionalisation and resilience in a rapidly changing environment."},
    {
      date: "Sunday 21/12",
      type: "Presentation",
      text: "Today was the first time groups presented their presentations. I found it crucial to watch this lecture and be attentive to learn from others mistakes and strong points. It was also important for me to understand the topics they were presenting."},
    {
      date: "Tuesday 23/12",
      type: "Presentation",
      text: "In this lecture my group and I presented our presentation and it was the last lecture I attended this semester. Even though I used to be very confident at presenting today, I found myself a bit nervous and I thought maybe it’s because I haven’t presented in front of people in a while. In addition to learning new concepts in today’s lecture, it also opened up my eyes to my weaknesses in presentation skills, but I will be working on it in my free time."}
  ];

  return (
    <div className="reflections-wrapper">
      {reflections.map((item, index) => (
        <div className="reflection-card" key={index}>
        <span className={`reflection-tag ${item.type.toLowerCase()}`}>
            {item.type}
        </span>
        <h3>{item.date}</h3>
        <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
