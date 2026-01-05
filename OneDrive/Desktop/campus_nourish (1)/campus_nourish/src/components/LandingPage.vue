<template>
  <v-app class="study-buddy-app">
    <!-- Navbar -->
    <v-app-bar app color="#4A90A4" elevate-on-scroll sticky style="z-index: 20">
      <v-toolbar-title>
        <div class="d-flex align-center">
          <v-icon size="28" color="white">mdi-book-open-page-variant</v-icon>
          <span
            class="font-weight-bold"
            style="
              color: white;
              margin-left: 10px;
              font-size: 1.2rem;
              white-space: normal;
              overflow: visible;
              letter-spacing: 1px;
            "
          >
            Study Buddy
          </span>
        </div>
      </v-toolbar-title>
      <v-spacer></v-spacer>

      <div class="d-none d-md-flex">
        <v-btn text color="white" to="/">Home</v-btn>
        <v-btn text color="white" to="/about">About</v-btn>
        <v-btn text color="white" to="/login">Login</v-btn>
        <v-btn outlined color="white" class="ml-2" to="/register">Sign Up</v-btn>
      </div>

      <v-btn icon class="d-md-none" color="white" @click="drawer = !drawer">
        <v-icon>mdi-menu</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Sidebar Drawer -->
    <v-navigation-drawer v-model="drawer" app temporary color="#4A90A4" left>
      <v-list>
        <v-list-item to="/" class="white--text">
          <v-list-item-title class="white--text">Home</v-list-item-title>
        </v-list-item>
        <v-list-item to="/about" class="white--text">
          <v-list-item-title class="white--text">About</v-list-item-title>
        </v-list-item>
        <v-list-item to="/login" class="white--text">
          <v-list-item-title class="white--text">Login</v-list-item-title>
        </v-list-item>
        <v-list-item to="/register" class="white--text">
          <v-list-item-title class="white--text">Sign Up</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Page Content -->
    <v-main class="main-content">
      <v-container>
        <!-- Hero Section -->
        <v-row justify="center" align="center" class="hero-section my-10">
          <v-col cols="12" md="8" class="text-center">
            <div class="hero-icon-wrapper mb-4">
              <v-icon size="64" color="white">mdi-account-group</v-icon>
            </div>
            <h1 class="hero-title mb-4">
              Find Your Perfect Study Group
            </h1>
            <p class="hero-subtitle mb-6">
              Connect with fellow students, collaborate on coursework, and achieve academic success together.
            </p>
            <div class="hero-buttons">
              <v-btn x-large color="#4A90A4" dark class="mr-3 hero-btn" to="/register">
                <v-icon left>mdi-rocket-launch</v-icon>
                Get Started
              </v-btn>
              <v-btn x-large outlined color="#4A90A4" class="hero-btn" to="/about">
                <v-icon left>mdi-information</v-icon>
                Learn More
              </v-btn>
            </div>
          </v-col>
        </v-row>

        <!-- Features Section -->
        <v-row class="features-section my-12">
          <v-col cols="12" class="text-center mb-6">
            <h2 class="section-title">Why Choose Study Buddy?</h2>
          </v-col>
          <v-col cols="12" md="4" class="text-center">
            <v-card class="feature-card pa-6 mx-2" elevation="4">
              <div class="feature-icon-wrapper mb-4">
                <v-icon size="48" color="#4A90A4">mdi-magnify</v-icon>
              </div>
              <h3 class="feature-title my-3">Find Study Groups</h3>
              <p class="feature-description">Browse groups by course, topic, or meeting time.</p>
            </v-card>
          </v-col>
          <v-col cols="12" md="4" class="text-center">
            <v-card class="feature-card pa-6 mx-2" elevation="4">
              <div class="feature-icon-wrapper mb-4">
                <v-icon size="48" color="#6B5B95">mdi-brain</v-icon>
              </div>
              <h3 class="feature-title my-3">Collaborative Learning</h3>
              <p class="feature-description">Share knowledge and learn from your peers.</p>
            </v-card>
          </v-col>
          <v-col cols="12" md="4" class="text-center">
            <v-card class="feature-card pa-6 mx-2" elevation="4">
              <div class="feature-icon-wrapper mb-4">
                <v-icon size="48" color="#88B04B">mdi-trophy</v-icon>
              </div>
              <h3 class="feature-title my-3">Academic Success</h3>
              <p class="feature-description">Boost your grades with the support of a community.</p>
            </v-card>
          </v-col>
        </v-row>

        <!-- Testimonials Section -->
        <v-row justify="center" class="testimonials-section my-12">
          <v-col cols="12" class="text-center mb-6">
            <h2 class="section-title">What Students Say</h2>
          </v-col>
          <v-col cols="12" md="8">
            <div class="testimonial-wrapper position-relative">
              <!-- Prev Button -->
              <v-btn icon class="prev-btn" @click="prevTestimonial" color="#4A90A4">
                <v-icon>mdi-chevron-left</v-icon>
              </v-btn>

              <!-- Testimonial Content -->
              <v-card class="testimonial-card text-center pa-6 mx-8" elevation="3">
                <v-avatar size="64" color="#4A90A4" class="mb-4">
                  <v-icon size="40" color="white">mdi-account</v-icon>
                </v-avatar>
                <v-card-text>
                  <p class="testimonial-quote">"{{ testimonials[currentTestimonial].message }}"</p>
                  <p class="testimonial-author">
                    - {{ testimonials[currentTestimonial].author }}
                  </p>
                </v-card-text>
              </v-card>

              <!-- Next Button -->
              <v-btn icon class="next-btn" @click="nextTestimonial" color="#4A90A4">
                <v-icon>mdi-chevron-right</v-icon>
              </v-btn>
            </div>
          </v-col>
        </v-row>

        <!-- Call-to-Action Section -->
        <v-row justify="center" align="center" class="cta-section my-12">
          <v-col cols="12" md="10">
            <v-card class="cta-card pa-8 text-center" color="#4A90A4" dark>
              <v-icon size="48" class="mb-4">mdi-school</v-icon>
              <h2 class="cta-title mb-3">Ready to Boost Your Grades?</h2>
              <p class="cta-subtitle mb-6">Join Study Buddy today and find your perfect study partners!</p>
              <v-btn x-large color="white" class="cta-btn" to="/register">
                <span style="color: #4A90A4; font-weight: bold;">Create Free Account</span>
              </v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Footer -->
    <v-footer color="#2C3E50" class="study-footer" padless>
      <v-container>
        <v-row justify="space-between" align="center" class="py-4">
          <v-col cols="12" md="4" class="text-white text-center text-md-left">
            <div class="d-flex align-center justify-center justify-md-start">
              <v-icon color="white" class="mr-2">mdi-book-open-page-variant</v-icon>
              <span class="footer-brand">Study Buddy</span>
            </div>
            <p class="footer-copyright mt-2">
              &copy; {{ new Date().getFullYear() }} Study Buddy. All Rights Reserved.
            </p>
          </v-col>
          <v-col cols="12" md="4" class="text-center">
            <v-btn icon color="white" class="mx-1">
              <v-icon>mdi-facebook</v-icon>
            </v-btn>
            <v-btn icon color="white" class="mx-1">
              <v-icon>mdi-twitter</v-icon>
            </v-btn>
            <v-btn icon color="white" class="mx-1">
              <v-icon>mdi-instagram</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="12" md="4" class="text-white text-center text-md-right">
            <a href="#" class="footer-link">Privacy Policy</a>
            <span class="mx-2">|</span>
            <a href="#" class="footer-link">Terms of Service</a>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
      currentTestimonial: 0, // Index of the currently displayed testimonial
      testimonials: [
        {
          message: "Study Buddy helped me find the perfect study group for my Calculus course!",
          author: "Sarah Johnson",
        },
        {
          message: "I've made amazing study partners through this platform. Highly recommend!",
          author: "Michael Chen",
        },
        {
          message: "The collaboration and support I found here made studying so much easier.",
          author: "Emily Rodriguez",
        },
      ],
    };
  },
  methods: {
    prevTestimonial() {
      // Navigate to the previous testimonial
      if (this.currentTestimonial === 0) {
        this.currentTestimonial = this.testimonials.length - 1;
      } else {
        this.currentTestimonial -= 1;
      }
    },
    nextTestimonial() {
      // Navigate to the next testimonial
      if (this.currentTestimonial === this.testimonials.length - 1) {
        this.currentTestimonial = 0;
      } else {
        this.currentTestimonial += 1;
      }
    },
  },
};
</script>

<style scoped>
.study-buddy-app {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f4f8 100%);
}

.main-content {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f4f8 100%);
  min-height: 100vh;
}

/* Hero Section */
.hero-icon-wrapper {
  display: inline-block;
  padding: 20px;
  background: linear-gradient(135deg, #4A90A4 0%, #6B5B95 100%);
  border-radius: 50%;
}

.hero-title {
  font-size: 2.8rem;
  font-weight: 800;
  color: #2C3E50;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #5D6D7E;
  max-width: 600px;
  margin: 0 auto;
}

.hero-btn {
  border-radius: 30px;
  text-transform: none;
  font-weight: 600;
}

/* Section Titles */
.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: #2C3E50;
}

/* Features */
.feature-card {
  border-radius: 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
}

.feature-icon-wrapper {
  display: inline-block;
  padding: 16px;
  background: linear-gradient(135deg, #f0f4f8 0%, #e4e8ec 100%);
  border-radius: 16px;
}

.feature-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2C3E50;
}

.feature-description {
  color: #5D6D7E;
}

/* Testimonials */
.testimonial-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.testimonial-card {
  border-radius: 20px;
  flex: 1;
}

.testimonial-quote {
  font-size: 1.1rem;
  font-style: italic;
  color: #2C3E50;
  line-height: 1.6;
}

.testimonial-author {
  font-weight: 600;
  color: #4A90A4;
  margin-top: 16px;
}

.prev-btn,
.next-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: #ffffff;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 10;
}

.prev-btn {
  left: 0;
}

.next-btn {
  right: 0;
}

/* CTA Section */
.cta-card {
  border-radius: 24px;
  background: linear-gradient(135deg, #4A90A4 0%, #6B5B95 100%) !important;
}

.cta-title {
  font-size: 1.8rem;
  font-weight: 700;
}

.cta-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
}

.cta-btn {
  border-radius: 30px;
  text-transform: none;
}

/* Footer */
.footer-brand {
  font-weight: 700;
  font-size: 1.2rem;
  color: white;
}

.footer-copyright {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-bottom: 0;
}

.footer-link {
  color: white;
  text-decoration: none;
  opacity: 0.8;
}

.footer-link:hover {
  opacity: 1;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  .section-title {
    font-size: 1.6rem;
  }
}
</style>
