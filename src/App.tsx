import { useEffect, useState } from 'react'
import {
  BriefcaseBusiness,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  Gamepad2,
  GraduationCap,
  Mail,
  MapPin,
  Moon,
  Sun,
} from 'lucide-react'
import './App.css'
import profilePic from './assets/BEJEC, DAN ANTON C. - BSIT 1-B.jpg'
import { Badge } from './components/ui/badge'
import { buttonVariants } from './components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Switch } from './components/ui/switch'
import { cn } from './lib/utils'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <div className="min-h-screen w-full bg-background text-foreground py-6 px-4 md:py-10">
      <div className="mx-auto w-full max-w-4xl">
        <section className="mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 md:gap-6 text-center sm:text-left">
            <div className="shrink-0 border-2 border-border rounded shadow-md overflow-hidden bg-card">
              <img
                className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-cover block"
                src={profilePic}
                alt="Dan Bejec"
              />
            </div>

            <div className="flex-1 w-full flex flex-col items-center sm:items-start">
              <div className="flex items-center justify-center sm:justify-between gap-2 w-full">
                <h1 className="font-head text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                  Dan Bejec
                </h1>

                <div className="flex items-center gap-2">
                  <Sun className="size-4 text-muted-foreground" />
                  <Switch
                    size="sm"
                    checked={darkMode}
                    onCheckedChange={setDarkMode}
                    aria-label="Toggle dark mode"
                  />
                  <Moon className="size-4 text-muted-foreground" />
                </div>
              </div>

              <p className="text-xs md:text-sm text-muted-foreground mt-1 flex items-center justify-center sm:justify-start gap-1.5">
                <MapPin className="size-3.5 shrink-0" />
                <span className="truncate">Cebu City, Philippines</span>
              </p>

              <p className="flex items-center gap-2 text-sm md:text-base font-medium text-foreground mt-2">
                <span>Software Developer</span>
                <span className="text-muted-foreground">/</span>
                <span>Aspiring Quality Assurance Analyst</span>
              </p>

              <div className="mt-4 flex flex-wrap gap-2 justify-center sm:justify-start">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=danbejec4@gmail.com&su=Portfolio%20Inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: 'default', size: 'sm' }))}
                >
                  <Mail className="size-4" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="col-span-1 md:col-span-4 flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-head text-base md:text-lg font-bold">
                  <BriefcaseBusiness className="size-4 md:size-5 shrink-0" />
                  About
                </CardTitle>
              </CardHeader>
              <CardContent className="text-left text-xs md:text-sm flex flex-col gap-2.5 leading-relaxed">
                <p>
                  Hi, I&apos;m Dan Bejec, Graphic Designer and Programmer based in Cebu City, Philippines. I specialize in creating visually appealing designs and developing functional applications.
                </p>
                <p>
                  Driven by curiosity and a problem-solving mindset, I focus on front-end development, modern web experiences, and learning new technologies to build solutions that make a real impact.
                </p>
              </CardContent>
            </Card>

            <Card className="flex-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-head text-base md:text-lg font-bold">
                  <Gamepad2 className="size-4 md:size-5 shrink-0" />
                  Beyond Coding
                </CardTitle>
              </CardHeader>
              <CardContent className="text-left text-xs md:text-sm flex flex-col gap-2.5 leading-relaxed">
                <p>
                  When I&apos;m not writing code, I unwind by playing online competitive matches in Valoran with fast-paced gameplay keeping my creativity and focus sharp.
                </p>
                <p>
                  Aside from gaming, I&apos;m also a big fan of video editing—turning raw clips from my gallery and everyday sidequests into short edits and stories worth rewatching. Experimenting with pacing, transitions, and music is another creative outlet I really enjoy.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="col-span-1 md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-head text-base md:text-lg font-bold">
                <GraduationCap className="size-4 md:size-5 shrink-0" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="text-left">
              <div className="relative space-y-4">
                <div className="absolute left-1.5 top-1.5 bottom-2 w-0.5 bg-border" />

                <div className="relative pl-6">
                  <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-border bg-primary transition-colors" />
                  <div className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-2">
                      <h3 className="text-sm font-semibold text-foreground leading-snug">
                        Cebu Technological University - Main Campus
                      </h3>
                      <Badge variant="default" className="text-[10px] shadow-none">
                        2026
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      M.J. Cuenco Ave. Corner R. Palma St., Cebu City
                    </p>
                    <p className="text-xs font-medium text-foreground">Tertiary</p>
                  </div>
                </div>

                <div className="relative pl-6">
                  <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-border bg-background hover:bg-primary transition-colors" />
                  <div className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-2">
                      <h3 className="text-sm font-semibold text-foreground leading-snug">
                        Dalaguete National High School
                      </h3>
                      <Badge variant="secondary" className="text-[10px] shadow-none">
                        2023
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Poblacion, Dalaguete, Cebu
                    </p>
                    <p className="text-xs font-medium text-foreground">Secondary</p>
                  </div>
                </div>

                <div className="relative pl-6">
                  <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-border bg-background hover:bg-primary transition-colors" />
                  <div className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-2">
                      <h3 className="text-sm font-semibold text-foreground leading-snug">
                        Eager Minds School of Dalaguete
                      </h3>
                      <Badge variant="secondary" className="text-[10px] shadow-none">
                        2017
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Poblacion, Dalaguete, Cebu
                    </p>
                    <p className="text-xs font-medium text-foreground">Elementary</p>
                  </div>
                </div>

                <div className="relative pl-6">
                  <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-border bg-background hover:bg-primary transition-colors" />
                  <div className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-2">
                      <h3 className="text-sm font-semibold text-foreground leading-snug">
                        Sacsac Elementary School
                      </h3>
                      <Badge variant="secondary" className="text-[10px] shadow-none">
                        2014
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Sacsac, Dalaguete, Cebu
                    </p>
                    <p className="text-xs font-medium text-foreground">Elementary</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-1 md:col-span-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-head text-base md:text-lg font-bold">
                <FolderGit2 className="size-4 md:size-5 shrink-0" />
                Recent Projects
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-1 gap-3">
              <a
                href="https://frontend-laravel.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Card
                  size="sm"
                  className="h-full shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-2 h-full">
                    <p className="text-sm font-head font-bold text-foreground">
                      ExamBits
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-3 flex-1">
                      A web-based platform designed to facilitate the creation of quizzes or mock examinations. With AI , the platform can automatically generate questions based on the content provided by users. This enables educators, trainers, and learners to efficiently transform study materials, documents, or lecture notes into comprehensive assessments, enhancing both the learning and evaluation process. The system prioritizes ease of use while ensuring that generated assessments are relevant, accurate, and tailored to the input content.
                    </p>
                    <div className="pt-1">
                      <Badge variant="secondary" className="shadow-none">
                        Link
                        <ExternalLink className="size-3" />
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </a>

              <a href="#" className="block w-full">
                <Card
                  size="sm"
                  className="h-full shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-2 h-full">
                    <p className="text-sm font-head font-bold text-foreground">
                      AirBnBreeze
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-3 flex-1">
                      A web-based platform designed to facilitate the vacation rental process by connecting property owners with potential guests. The system streamlines the experience of listing, searching, booking, and managing rental properties. It provides tools for property owners to showcase their spaces with detailed descriptions, photos, and availability, while offering guests a seamless interface to discover, compare, and reserve suitable accommodations. The platform handles inquiries, booking confirmations, secure payments, and transparent reviews to build trust and efficiency within the short-term rental market.
                    </p>
                    <div className="pt-1">
                      <Badge variant="secondary" className="shadow-none">
                        Link
                        <ExternalLink className="size-3" />
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </a>

              {/* <a href="#" className="block w-full">
                <Card
                  size="sm"
                  className="h-full shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-2 h-full">
                    <p className="text-sm font-head font-bold text-foreground">
                      Entervene
                    </p>
                    <p className="text-xs text-muted-foreground flex-1">About</p>
                    <div className="pt-1">
                      <Badge variant="secondary" className="shadow-none">
                        Link
                        <ExternalLink className="size-3" />
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </a>

              <a href="#" className="block w-full">
                <Card
                  size="sm"
                  className="h-full shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-2 h-full">
                    <p className="text-sm font-head font-bold text-foreground">
                      Project 4
                    </p>
                    <p className="text-xs text-muted-foreground flex-1">About</p>
                    <div className="pt-1">
                      <Badge variant="secondary" className="shadow-none">
                        Link
                        <ExternalLink className="size-3" />
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </a> */}
            </CardContent>
          </Card>

          <Card className="col-span-1 md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-head text-base md:text-lg font-bold">
                <FolderGit2 className="size-4 md:size-5 shrink-0" />
                Recent Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <a
                href="https://coursera.org/share/162f2589201f671e35029ebc2e92c434"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Card
                  size="sm"
                  className="bg-accent shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-1">
                    <p className="text-sm font-semibold text-foreground">
                      Create a High-Performing Team
                    </p>
                    <p className="text-xs text-muted-foreground">Google</p>
                  </CardContent>
                </Card>
              </a>
              <a
                href="https://www.credly.com/badges/5283c9af-e31f-402b-b4fa-20d6ae581332"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Card
                  size="sm"
                  className="bg-accent shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-1">
                    <p className="text-sm font-semibold text-foreground">
                      Introduction to Cybersecurity
                    </p>
                    <p className="text-xs text-muted-foreground">Cisco</p>
                  </CardContent>
                </Card>
              </a>
              <a
                href="https://coursera.org/share/a4a1b3e33448e454dfb8982d8604d67b"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Card
                  size="sm"
                  className="bg-accent shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-1">
                    <p className="text-sm font-semibold text-foreground">
                      Start the UX Design Process: Empathize, Define, and Ideate
                    </p>
                    <p className="text-xs text-muted-foreground">Google</p>
                  </CardContent>
                </Card>
              </a>
              <a
                href="https://coursera.org/share/e8515c072f9eee51539b8761fde6f020"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Card
                  size="sm"
                  className="bg-accent shadow-none transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="text-left flex flex-col gap-1">
                    <p className="text-sm font-semibold text-foreground">
                      Foundations of User Experience (UX) Design
                    </p>
                    <p className="text-xs text-muted-foreground">Google</p>
                  </CardContent>
                </Card>
              </a>
            </CardContent>
          </Card>



          <Card className="col-span-1 md:col-span-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-head text-base md:text-lg font-bold">
                <FlaskConical className="size-4 md:size-5 shrink-0" />
                Tech Stack
              </CardTitle>
            </CardHeader>
            <CardContent className="text-left">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-head font-semibold">Frontend</p>
                  <div className="flex flex-row gap-2 flex-wrap">
                    <Badge variant="outline" className="shadow-none">JavaScript</Badge>
                    <Badge variant="outline" className="shadow-none">React</Badge>
                    <Badge variant="outline" className="shadow-none">Tailwind CSS</Badge>
                    <Badge variant="outline" className="shadow-none">TypeScript</Badge>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-sm font-head font-semibold">Backend</p>
                  <div className="flex flex-row gap-2 flex-wrap">
                    <Badge variant="outline" className="shadow-none">Python</Badge>
                    <Badge variant="outline" className="shadow-none">PHP</Badge>
                    <Badge variant="outline" className="shadow-none">Laravel</Badge>
                    <Badge variant="outline" className="shadow-none">PostgreSQL</Badge>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-sm font-head font-semibold">DevOps &amp; Cloud</p>
                  <div className="flex flex-row gap-2 flex-wrap">
                    <Badge variant="outline" className="shadow-none">GitHub Actions</Badge>
                    <Badge variant="outline" className="shadow-none">Firebase Studio</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}

export default App
