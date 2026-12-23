import Image from 'next/image'
import { FaLinkedin, FaExternalLinkAlt } from 'react-icons/fa'

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0d1117]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="md:w-2/5 flex-shrink-0">
            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden border border-[#30363d]">
              <Image
                src="/img/slide_about.jpg"
                alt="Timothy Pomaville"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            <div className="mt-5 space-y-2">
              <h4 className="text-[#e6edf3] text-lg font-semibold">Timothy Pomaville</h4>
              <p className="text-[#8b949e] text-sm">Principal Solutions Architect &amp; Data Engineer</p>
              <div className="flex gap-4 pt-2">
                <a
                  href="https://linkedin.com/in/timothy-pomaville"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>
                <a
                  href="https://www.morningstareng.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                >
                  <FaExternalLinkAlt className="text-[10px]" />
                  morningstareng.com
                </a>
              </div>
            </div>
          </div>

          <div className="md:w-3/5">
            <p className="text-[#c9d1d9] text-sm leading-relaxed mb-4 border-l-2 border-[#58a6ff]/50 pl-4">
              Right now I&apos;m back in school, working through a master&apos;s in computer science
              at the University of Illinois Urbana-Champaign. I&apos;m on the artificial intelligence
              track and will add distributed systems soon. I&apos;ve kept a 4.0 so far, and I finish
              in 2028.
            </p>

            <p className="text-[#8b949e] text-sm leading-relaxed mb-4">
              I started out as a chemical engineer and spent most of my career in plants: automotive,
              chemical, and aerospace. I&apos;ve been on the floor when a sensor drops out or a batch
              goes sideways, and I know how much rides on the data being right in that moment. That
              never left me. When I build a data system today, I&apos;m picturing the person who has
              to trust it at the worst possible time.
            </p>

            <p className="text-[#8b949e] text-sm leading-relaxed mb-4">
              About six years ago I started pulling toward software, and it turned into the work I
              enjoy most. I build and run Kubernetes platforms for data teams. My own runs Spark,
              Airflow, MLflow, Trino, JupyterHub, and Metabase on self-hosted hardware, held together
              with ArgoCD, Vault, and Keycloak. The part I like is the plumbing nobody notices: the
              stuff that lets people get their work done without filing a ticket and waiting on
              someone like me.
            </p>

            <p className="text-[#8b949e] text-sm leading-relaxed mb-7">
              These days I mostly work where the plant meets the data platform, getting historians,
              process data, and ML pipelines to finally talk to each other. That&apos;s what my
              consultancy, Morning Star Engineering, does. If you&apos;re working on something like
              that, I&apos;d like to hear about it.
            </p>

            <h5 className="text-[#e6edf3] text-base font-semibold mb-3">How I Use AI</h5>
            <p className="text-[#8b949e] text-sm leading-relaxed">
              I use AI every day. It writes boilerplate, drafts tests, and gets me unstuck faster than
              a search engine ever did. What it can&apos;t do is stand on a plant floor. It
              doesn&apos;t know that a temperature reading is off because someone moved the
              thermocouple last week, or that a clean-looking dataset is hiding a shift change.
              Knowing those things is most of the job, and I learned them by being wrong in person,
              over years. So I let AI speed up the typing, and I keep the judgment. In manufacturing a
              bad assumption can turn into a scrapped batch or a safety problem, and I want that call
              to be mine.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
