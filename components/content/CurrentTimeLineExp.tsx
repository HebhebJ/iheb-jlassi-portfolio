import { Timeline, TimelineEvent } from './TimeLineExp';

export function calculateDuration(startDate: string, showMonths: boolean): string {
  const start: Date = new Date(startDate);
  const now: Date = new Date();
  const diff: number = now.getTime() - start.getTime();
  const diffDate: Date = new Date(diff);
  const years: number = diffDate.getUTCFullYear() - 1970;
  const months: number = diffDate.getUTCMonth();

  if (years === 1 && months === 0) {
    return "1 year";
  } else if (!showMonths) {
    return `${years} years`;
  } else {
    return `${years} yr ${months} mos`;
  }
}

const CurrentTimeLineExp = () => {
  return (
    <Timeline>

      <TimelineEvent active>
      <TimelineEvent.Title>KICKSOFT | Jun. 2024 -- Aug. 2024</TimelineEvent.Title>

      <TimelineEvent.Description>
        Full-Stack Web Intern -- Built a real-time multiplayer quiz game (solo, 1v1, private rooms) using Socket.IO. Implemented accounts, stats, leaderboard, wallet, and shop with filters and cosmetics. Created a generative avatar system with AI (Qwen/Ollama) and Cloudinary storage. Stack: React, Node.js, Socket.IO, MongoDB, Cloudinary, Qwen.
      </TimelineEvent.Description>

      
      </TimelineEvent>

      <TimelineEvent>

        <TimelineEvent.Title>DESSA.TN | Jun. 2023 -- Aug. 2023</TimelineEvent.Title>

        <TimelineEvent.Description>
          Full-Stack Developer Intern -- Migrated the frontend to Next.js + TypeScript for better performance, SEO, and scalability. Overhauled authentication with NestJS (JWT access/refresh) and NextAuth. Developed an advanced search and filtering system (price, location, type). Integrated AWS S3 for image storage and ClickToPay for payments. Stack: Next.js, NestJS, PostgreSQL, Prisma, AWS S3.
        </TimelineEvent.Description>

      </TimelineEvent>

      <TimelineEvent last>
      <TimelineEvent.Title>ALKIMIA | Jul. 2022 -- Aug. 2022</TimelineEvent.Title>

      <TimelineEvent.Description>
        Introductory Internship in Networking -- Discovered network architecture and configured equipment including switches and routers. First hands-on experience with enterprise infrastructure and IT operations.
      </TimelineEvent.Description>

    
      </TimelineEvent>

    </Timeline>
  )
}

export default CurrentTimeLineExp;
