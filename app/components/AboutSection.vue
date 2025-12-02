<template>
  <section id="about" class="py-20 bg-cream-dark torn-edge torn-edge-top">
    <div class="container mx-auto px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Title -->
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-brown mb-4">About Me</h2>
          <p class="text-text-light text-lg">Get to know my background and expertise</p>
        </div>

        <!-- Background -->
        <div class="mb-16">
          <div class="bg-cream rounded-3xl p-8 md:p-12 shadow-sm">
            <h3 class="text-2xl font-bold text-brown mb-6">Background</h3>
            <div class="text-text-light leading-relaxed space-y-4">
              <p>
                With over 4 years of experience in management and leadership, I've had the privilege 
                of working with diverse teams and organizations to drive meaningful change and achieve 
                ambitious goals.
              </p>
              <p>
                My journey has taken me through various industries, where I've honed my skills in 
                strategic planning, team building, and operational excellence. I'm passionate about 
                creating environments where people can thrive and deliver their best work.
              </p>
              <p>
                I believe in leading with empathy, making data-driven decisions, and fostering a 
                culture of continuous improvement and innovation.
              </p>
            </div>
          </div>
        </div>

        <!-- Expertise -->
        <div>
          <h3 class="text-2xl font-bold text-brown mb-8 text-center">Areas of Expertise</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              v-for="expertise in expertiseAreas" 
              :key="expertise.id"
              class="bg-cream rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div class="flex items-center gap-4 mb-4">
                <div class="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Icon :name="expertise.icon" class="w-6 h-6 text-brown" />
                </div>
                <h4 class="text-xl font-bold text-brown">{{ expertise.title }}</h4>
              </div>
              <p class="text-text-light">{{ expertise.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const expertiseAreas = [
  {
    id: 1,
    title: 'Strategic Planning',
    icon: 'mdi:strategy',
    description: 'Developing and executing comprehensive strategies that align with organizational goals and drive long-term success.'
  },
  {
    id: 2,
    title: 'Team Leadership',
    icon: 'mdi:account-group',
    description: 'Building and leading high-performing teams through mentorship, clear communication, and fostering collaboration.'
  },
  {
    id: 3,
    title: 'Project Management',
    icon: 'mdi:clipboard-check',
    description: 'Managing complex projects from inception to completion, ensuring timely delivery and stakeholder satisfaction.'
  },
  {
    id: 4,
    title: 'Process Optimization',
    icon: 'mdi:cog',
    description: 'Identifying inefficiencies and implementing streamlined processes to improve productivity and reduce costs.'
  },
  {
    id: 5,
    title: 'Change Management',
    icon: 'mdi:refresh',
    description: 'Leading organizational transformations with a people-first approach, ensuring smooth transitions and adoption.'
  },
  {
    id: 6,
    title: 'Stakeholder Relations',
    icon: 'mdi:handshake',
    description: 'Building strong relationships with stakeholders at all levels, ensuring alignment and effective communication.'
  }
]
</script>