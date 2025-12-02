<template>
  <section id="contributions" class="py-20 bg-cream-dark torn-edge torn-edge-top">
    <div class="container mx-auto px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Title -->
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-brown mb-4">Contributions</h2>
          <p class="text-text-light text-lg">Projects and initiatives I've contributed to</p>
        </div>

        <!-- Contributions Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="contribution in contributions" 
            :key="contribution.id"
            class="bg-cream rounded-3xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
          >
            <!-- Image -->
            <div class="w-full h-48 rounded-2xl mb-6 overflow-hidden border-3 border-brown/40">
              <NuxtImg 
                :src="contribution.image" 
                :alt="contribution.title"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <!-- Category -->
            <span class="inline-block px-3 py-1 bg-rose/20 text-brown text-xs font-semibold rounded-full mb-3">
              {{ contribution.category }}
            </span>

            <!-- Title -->
            <h3 class="text-xl font-bold text-brown mb-3">{{ contribution.title }}</h3>

            <!-- Description -->
            <p class="text-text-light text-sm leading-relaxed mb-4">{{ contribution.description }}</p>

            <!-- Impact/Result -->
            <div v-if="contribution.impact" class="flex items-start gap-2 text-sm">
              <Icon name="mdi:chart-line" class="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              <span class="text-text-light">{{ contribution.impact }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const contributions = [
  {
    id: 1,
    title: 'Digital Transformation Initiative',
    category: 'Leadership',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop',
    description: 'Led company-wide digital transformation, modernizing workflows and implementing new technologies.',
    impact: 'Improved operational efficiency by 45%'
  },
  {
    id: 2,
    title: 'Mentorship Program',
    category: 'Community',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
    description: 'Established and managed a mentorship program connecting experienced professionals with emerging talent.',
    impact: '50+ mentees supported over 2 years'
  },
  {
    id: 3,
    title: 'Sustainability Project',
    category: 'Innovation',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop',
    description: 'Spearheaded sustainability initiatives reducing company carbon footprint and operational costs.',
    impact: '30% reduction in waste production'
  },
  {
    id: 4,
    title: 'Cross-Team Collaboration',
    category: 'Process',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop',
    description: 'Created frameworks for improved cross-departmental communication and project collaboration.',
    impact: 'Enhanced team alignment by 60%'
  },
  {
    id: 5,
    title: 'Customer Experience Program',
    category: 'Strategy',
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=600&h=400&fit=crop',
    description: 'Designed and implemented customer-first strategies that transformed service delivery.',
    impact: 'Customer satisfaction increased to 92%'
  },
  {
    id: 6,
    title: 'Training & Development',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop',
    description: 'Developed comprehensive training modules for leadership and professional development.',
    impact: '200+ employees trained annually'
  }
]
</script>