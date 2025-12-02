<template>
  <section id="experiences" class="py-20 bg-cream">
    <div class="container mx-auto px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Title -->
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-brown mb-4">Experience</h2>
          <p class="text-text-light text-lg">My professional journey and achievements</p>
        </div>

        <!-- Timeline -->
        <div class="space-y-8">
          <div 
            v-for="(experience, index) in experiences" 
            :key="experience.id"
            class="relative"
          >
            <!-- Timeline connector line (except for last item) -->
            <div 
              v-if="index !== experiences.length - 1"
              class="hidden md:block absolute left-[1.4rem] top-20 w-0.5 h-full bg-rose/30"
            ></div>

            <!-- Experience Card -->
            <div class="flex gap-6">
              <!-- Timeline dot -->
              <div class="hidden md:flex items-start pt-2">
                <div class="w-12 h-12 rounded-full bg-rose/20 border-4 border-cream flex items-center justify-center z-10">
                  <Icon name="mdi:briefcase" class="w-5 h-5 text-brown" />
                </div>
              </div>

              <!-- Content Card -->
              <div class="flex-1 bg-cream-dark rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <!-- Period -->
                <div class="flex items-center gap-2 text-text-light text-sm mb-3">
                  <Icon name="mdi:calendar" class="w-4 h-4" />
                  <span>{{ experience.period }}</span>
                </div>

                <!-- Position & Company -->
                <h3 class="text-2xl font-bold text-brown mb-2">{{ experience.position }}</h3>
                <p class="text-lg text-accent mb-4">{{ experience.company }}</p>

                <!-- Description -->
                <p class="text-text-light leading-relaxed mb-4">{{ experience.description }}</p>

                <!-- Achievements/Highlights -->
                <div v-if="experience.highlights && experience.highlights.length > 0" class="mt-4">
                  <h4 class="text-sm font-semibold text-brown mb-2">Key Achievements:</h4>
                  <ul class="space-y-2">
                    <li 
                      v-for="(highlight, hIndex) in experience.highlights" 
                      :key="hIndex"
                      class="flex items-start gap-2 text-text-light text-sm"
                    >
                      <Icon name="mdi:check-circle" class="w-4 h-4 text-rose mt-0.5 flex-shrink-0" />
                      <span>{{ highlight }}</span>
                    </li>
                  </ul>
                </div>

                <!-- Skills/Tags -->
                <div v-if="experience.skills && experience.skills.length > 0" class="flex flex-wrap gap-2 mt-4">
                  <span 
                    v-for="skill in experience.skills" 
                    :key="skill"
                    class="px-3 py-1 bg-blush rounded-full text-text-dark text-sm"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const experiences = [
  {
    id: 1,
    position: 'Senior Manager',
    company: 'Company Name',
    period: 'Jan 2022 - Present',
    description: 'Leading cross-functional teams to deliver strategic initiatives and drive organizational growth.',
    highlights: [
      'Increased team productivity by 35% through process optimization',
      'Successfully managed $2M+ budget across multiple projects',
      'Mentored and developed 10+ team members for leadership roles'
    ],
    skills: ['Leadership', 'Strategy', 'Budgeting', 'Team Development']
  },
  {
    id: 2,
    position: 'Project Manager',
    company: 'Previous Company',
    period: 'Mar 2019 - Dec 2021',
    description: 'Managed end-to-end delivery of complex projects while ensuring stakeholder satisfaction.',
    highlights: [
      'Delivered 15+ projects on time and within budget',
      'Implemented agile methodologies across the organization',
      'Reduced project delivery time by 25%'
    ],
    skills: ['Project Management', 'Agile', 'Stakeholder Management']
  },
  {
    id: 3,
    position: 'Team Lead',
    company: 'Another Company',
    period: 'Jun 2017 - Feb 2019',
    description: 'Led a team of professionals to achieve departmental goals and objectives.',
    highlights: [
      'Built and scaled team from 5 to 15 members',
      'Improved customer satisfaction scores by 40%',
      'Developed training programs for new hires'
    ],
    skills: ['Team Building', 'Training', 'Operations']
  }
]
</script>