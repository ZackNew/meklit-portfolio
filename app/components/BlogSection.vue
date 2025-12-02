
<template>
  <section id="blog" class="py-20 bg-cream-dark torn-edge torn-edge-top">
    <div class="container mx-auto px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Title -->
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-brown mb-4">Blog</h2>
          <p class="text-text-light text-lg">Thoughts, insights, and stories</p>
        </div>

        <!-- Blog Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article 
            v-for="post in blogPosts" 
            :key="post.id"
            class="bg-cream rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-2 group"
          >
            <!-- Featured Image -->
            <div class="relative h-56 overflow-hidden">
              <NuxtImg 
                :src="post.image" 
                :alt="post.title"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />
              <!-- Category Badge -->
              <span class="absolute top-4 left-4 px-4 py-1.5 bg-rose/90 backdrop-blur-sm text-cream text-xs font-semibold rounded-full">
                {{ post.category }}
              </span>
            </div>

            <!-- Content -->
            <div class="p-6">
              <!-- Date & Reading Time -->
              <div class="flex items-center gap-4 text-text-light text-sm mb-3">
                <div class="flex items-center gap-1">
                  <Icon name="mdi:calendar" class="w-4 h-4" />
                  <span>{{ post.date }}</span>
                </div>
                <div class="flex items-center gap-1">
                  <Icon name="mdi:clock-outline" class="w-4 h-4" />
                  <span>{{ post.readTime }} min read</span>
                </div>
              </div>

              <!-- Title -->
              <h3 class="text-xl font-bold text-brown mb-3 line-clamp-2 group-hover:text-brown-light transition-colors">
                {{ post.title }}
              </h3>

              <!-- Excerpt -->
              <p class="text-text-light text-sm leading-relaxed mb-4 line-clamp-3">
                {{ post.excerpt }}
              </p>

              <!-- Read More Link -->
              <a 
                :href="post.link" 
                class="inline-flex items-center gap-2 text-brown font-semibold text-sm hover:text-brown-light transition-colors group"
              >
                <span>Read More</span>
                <Icon name="mdi:arrow-right" class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </article>
        </div>

        <!-- View All Button -->
        <div class="text-center mt-12">
          <a 
            href="#" 
            class="inline-flex items-center gap-2 px-8 py-3 bg-brown text-cream rounded-full hover:bg-brown-light transition-all hover:scale-105"
          >
            <span>View All Posts</span>
            <Icon name="mdi:arrow-right" class="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const blogPosts = [
  {
    id: 1,
    title: 'Leading Through Change: A Manager\'s Guide',
    category: 'Leadership',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    date: 'Nov 15, 2024',
    readTime: 5,
    excerpt: 'Change is inevitable in any organization. Learn how to guide your team through transitions with empathy and strategic thinking.',
    link: '#'
  },
  {
    id: 2,
    title: 'Building High-Performance Teams',
    category: 'Team Management',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
    date: 'Oct 28, 2024',
    readTime: 7,
    excerpt: 'Discover the essential elements of creating teams that consistently deliver exceptional results and maintain high morale.',
    link: '#'
  },
  {
    id: 3,
    title: 'The Future of Work: Adapting to New Realities',
    category: 'Innovation',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop',
    date: 'Oct 10, 2024',
    readTime: 6,
    excerpt: 'Exploring how modern workplaces are evolving and what leaders need to do to stay ahead of the curve.',
    link: '#'
  },
  {
    id: 4,
    title: 'Effective Communication in Remote Teams',
    category: 'Communication',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop',
    date: 'Sep 22, 2024',
    readTime: 4,
    excerpt: 'Best practices for maintaining clear communication and strong connections with distributed teams.',
    link: '#'
  },
  {
    id: 5,
    title: 'Strategic Planning for Long-term Success',
    category: 'Strategy',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
    date: 'Sep 5, 2024',
    readTime: 8,
    excerpt: 'A comprehensive approach to developing strategies that create lasting value and sustainable growth.',
    link: '#'
  },
  {
    id: 6,
    title: 'Mentorship: Growing the Next Generation',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=400&fit=crop',
    date: 'Aug 18, 2024',
    readTime: 5,
    excerpt: 'Why investing in mentorship programs is crucial for organizational success and personal fulfillment.',
    link: '#'
  }
]
</script>