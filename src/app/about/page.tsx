import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TeamMember from '@/components/TeamMember'
import Stats from '@/components/Stats'
import Timeline from '@/components/Timeline'

export default function About() {
  const teamMembers = [
    {
      name: 'John Doe',
      role: 'Founder & CEO',
      bio: 'Passionate about making web development accessible to everyone.',
      avatar: '👨‍💼'
    },
    {
      name: 'Jane Smith',
      role: 'Lead Developer',
      bio: 'Expert in Next.js and modern web technologies.',
      avatar: '👩‍💻'
    },
    {
      name: 'Mike Johnson',
      role: 'Design Lead',
      bio: 'Creating beautiful and intuitive user experiences.',
      avatar: '🎨'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">About Us</h1>
            <p className="text-xl max-w-2xl mx-auto">
              We're a team of passionate developers and designers dedicated to creating 
              amazing web experiences that are both beautiful and functional.
            </p>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Meet Our Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <TeamMember
                  key={index}
                  name={member.name}
                  role={member.role}
                  bio={member.bio}
                  avatar={member.avatar}
                />
              ))}
            </div>
          </div>
        </section>

        <Stats />
        <Timeline />
      </main>
      <Footer />
    </div>
  )
}
