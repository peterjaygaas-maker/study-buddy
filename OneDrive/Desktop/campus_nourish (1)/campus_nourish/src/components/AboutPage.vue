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

      <!-- Show buttons for larger screens -->
      <div class="d-none d-md-flex">
        <v-btn text color="white" to="/">Home</v-btn>
        <v-btn text color="white" to="/about">About</v-btn>
        <v-btn text color="white" to="/login">Login</v-btn>
        <v-btn outlined color="white" class="ml-2" to="/register">Sign Up</v-btn>
      </div>

      <!-- Hamburger menu for smaller screens -->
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
    <v-main>
      <v-container>
        <v-row>
          <v-col cols="12">
            <v-toolbar-title class="text-center" style="width: 100%">
              <div class="d-flex justify-center align-center" style="line-height: 1.2">
                <v-icon size="30" color="green" style="margin-right: 8px"
                  >mdi-school</v-icon
                >
                <span
                  class="font-weight-bold"
                  style="
                    color: #3e4e3a;
                    margin-left: 8px;
                    font-size: 2.5rem;
                    line-height: 1.2;
                    white-space: nowrap;
                  "
                >
                  Study Buddy
                </span>
              </div>
            </v-toolbar-title>

            <h1 class="text-center font-weight-bold mb-6" style="color: #3e4e3a">
              Discover Study Buddy: Learn Together, Succeed Together!
            </h1>
            <p class="text-center mb-10" style="font-size: 1.2rem; color: #5d6f61">
              Say goodbye to studying alone! Study Buddy connects you with
              classmates to form effective study groups. Whether you're prepping for
              finals or working on a group project, find your team here.
            </p>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <v-card outlined class="mb-6">
              <v-card-title class="font-weight-bold"
                >Find Your Group</v-card-title
              >
              <v-card-text
                >Discover study groups tailored to your courses and schedule. Our platform
                allows you to find and join groups that match your academic needs.
                Whether you're looking to review lecture notes, solve problem sets, or
                prepare for exams, we provide the connections you need to succeed.</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="6">
            <v-card outlined class="mb-6">
              <v-card-title class="font-weight-bold"
                >Collaborative Learning</v-card-title
              >
              <v-card-text
                >Explore a variety of study groups created by fellow students. Each group
                is categorized by course, topic, and meeting time, ensuring you can find
                the perfect match. Whether you're looking for a quick review session or
                a semester-long study partnership, our community has you covered.</v-card-text
              >
            </v-card>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="4">
            <v-card outlined class="mb-6">
              <v-card-title class="font-weight-bold">Share Knowledge</v-card-title>
              <v-card-text
                >Share your expertise by creating your own study groups and inviting
                others to join. Engage with fellow students through discussions and
                collaborative sessions. Connect with others who share your academic
                goals and create a supportive learning environment.</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card outlined class="mb-6">
              <v-card-title class="font-weight-bold">Track Progress</v-card-title>
              <v-card-text
                >Keep track of your study sessions and group activities. Ensure your
                study habits align with your academic goals. Whether you're focused on
                improving your GPA or mastering a difficult subject, our platform helps
                you stay organized and motivated.</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card outlined class="mb-6">
              <v-card-title class="font-weight-bold">Join Groups</v-card-title>
              <v-card-text
                >Found a group that interests you? Join it effortlessly with just one
                click. Whether it’s a one-time session or a recurring meeting, joining
                groups ensures you have the support you need, making studying more
                effective and enjoyable.</v-card-text
              >
            </v-card>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12">
            <v-card outlined>
              <v-card-title class="font-weight-bold"
                >Study History</v-card-title
              >
              <v-card-text
                >Maintain a log of your past study groups and sessions. Revisit the
                topics covered and the connections made. Your personalized history
                ensures you’ll always have a record of your academic journey.</v-card-text
              >
            </v-card>
          </v-col>
        </v-row>

        <v-row class="mt-8">
          <v-col cols="12" class="text-center">
            <p style="font-size: 1.1rem; color: #5d6f61">
              Study Buddy is here to simplify your academic life and create a
              vibrant community of learners. It’s more than a tool—it’s your partner in
              achieving academic success. Dive in, explore, and make studying a breeze
              with Study Buddy!
            </p>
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
    };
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

.about-icon-wrapper {
  display: inline-block;
  padding: 20px;
  background: linear-gradient(135deg, #4A90A4 0%, #6B5B95 100%);
  border-radius: 50%;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #2C3E50;
}

.page-subtitle {
  font-size: 1.2rem;
  color: #5D6D7E;
  max-width: 700px;
  margin: 0 auto;
}

.feature-card {
  border-radius: 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12) !important;
}

.feature-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2C3E50;
}

.feature-text {
  color: #5D6D7E;
  font-size: 0.95rem;
  line-height: 1.6;
}

.cta-card {
  border-radius: 20px;
  background: linear-gradient(135deg, #4A90A4 0%, #6B5B95 100%) !important;
}

.cta-title {
  font-size: 1.5rem;
  font-weight: 700;
}

.cta-text {
  font-size: 1rem;
  opacity: 0.9;
}

.closing-text {
  font-size: 1.1rem;
  color: #5D6D7E;
  max-width: 700px;
  margin: 0 auto;
}

.join-btn {
  border-radius: 30px;
  text-transform: none;
  font-weight: 600;
}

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
</style>
