<template>
  <section id="certifications" class="py-20 bg-cream">
    <div class="container mx-auto px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Title -->
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-brown mb-4">Certifications</h2>
          <p class="text-text-light text-lg">Professional credentials and achievements</p>
        </div>

        <!-- Certifications Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            v-for="cert in certifications" 
            :key="cert.id"
            class="flex gap-6 items-start"
          >
            <!-- Certificate/Company Logo -->
            <div class="shrink-0">
              <div class="w-16 h-16 md:w-32 md:h-32 rounded-2xl overflow-hidden border-2 border-brown/20 shadow-sm">
                <NuxtImg 
                  :src="cert.logo" 
                  :alt="cert.organization"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <!-- Certificate Details -->
            <div class="flex-1">
              <!-- Title -->
              <h3 class="text-xl font-bold text-brown mb-1">{{ cert.name }}</h3>
              
              <!-- Issuer -->
              <p class="text-accent font-semibold mb-2">{{ cert.organization }}</p>
              
              <!-- Date -->
              <div class="flex items-center gap-2 text-text-light text-sm mb-3">
                <Icon name="mdi:calendar" class="w-4 h-4" />
                <span>{{ cert.date }}</span>
              </div>

              <!-- Skills -->
              <!-- <div v-if="cert.skills && cert.skills.length > 0" class="flex flex-wrap gap-2">
                <span 
                  v-for="skill in cert.skills" 
                  :key="skill"
                  class="px-3 py-1 bg-blush text-brown text-xs rounded-full"
                >
                  {{ skill }}
                </span>
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const certifications = [
  {
    id: 1,
    name: 'Professional Leadership Certificate',
    organization: 'Leadership Institute',
    date: 'Dec 2023',
    logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop',
    skills: ['Strategic Leadership', 'Team Building', 'Change Management']
  },
  {
    id: 2,
    name: 'Project Management Professional (PMP)',
    organization: 'Project Management Institute',
    date: 'Jun 2022',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop',
    skills: ['Project Planning', 'Risk Management', 'Agile']
  },
  {
    id: 3,
    name: 'Executive Management Program',
    organization: 'Business School',
    date: 'Mar 2021',
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=200&h=200&fit=crop',
    skills: ['Strategic Planning', 'Financial Analysis', 'Operations']
  },
  {
    id: 4,
    name: 'Digital Transformation Certificate',
    organization: 'Technology Academy',
    date: 'Sep 2023',
    logo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=200&h=200&fit=crop',
    skills: ['Digital Strategy', 'Innovation', 'Tech Leadership']
  },
  {
    id: 5,
    name: 'Agile Certified Practitioner',
    organization: 'Agile Alliance',
    date: 'Jan 2023',
    logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop',
    skills: ['Scrum', 'Kanban', 'Lean']
  },
  {
    id: 6,
    name: 'Certified Scrum Master',
    organization: 'Scrum Alliance',
    date: 'Nov 2022',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop',
    skills: ['Scrum Framework', 'Sprint Planning', 'Team Facilitation']
  }
]
</script>