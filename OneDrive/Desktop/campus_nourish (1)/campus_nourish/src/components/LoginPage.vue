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

    <v-main class="main-content">
      <v-container class="d-flex align-center justify-center min-vh-100">
        <v-row>
          <v-col cols="12" class="text-center mb-5">
            <!-- Logo and Title -->
            <div class="login-icon-wrapper mb-4">
              <v-icon size="48" color="white">mdi-login</v-icon>
            </div>
            <h1 class="text-h4 font-weight-bold page-title">
              Welcome Back!
            </h1>
            <p class="page-subtitle">Sign in to continue learning with your study groups</p>
          </v-col>

          <v-row class="d-flex justify-center align-center">
            <v-col cols="12" sm="8" md="6" lg="4">
              <v-card
                class="py-6 px-4 mx-auto login-card"
                elevation="8"
              >
                <v-card-title
                  class="text-h5 d-flex justify-center card-title"
                >
                  <v-icon color="#4A90A4" class="mr-2">mdi-account-circle</v-icon>
                  Login
                </v-card-title>

                <v-card-text>
                  <v-form @submit.prevent="login">
                    <v-text-field
                      v-model="email"
                      label="Email"
                      type="email"
                      required
                      outlined
                      color="#4A90A4"
                      prepend-inner-icon="mdi-email"
                    ></v-text-field>
                    <v-text-field
                      v-model="password"
                      label="Password"
                      type="password"
                      required
                      outlined
                      color="#4A90A4"
                      prepend-inner-icon="mdi-lock"
                    ></v-text-field>

                    <v-btn type="submit" color="#4A90A4" block rounded dark class="login-btn">
                      <v-icon left>mdi-login</v-icon>
                      Login
                    </v-btn>
                  </v-form>
                  <div class="text-center mt-6">
                    <p class="signup-text">Don't have an account?</p>
                    <v-btn text color="#4A90A4" to="/register">
                      <v-icon left small>mdi-account-plus</v-icon>
                      Sign Up Now
                    </v-btn>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { supabase } from "@/supabase";

export default {
  name: "LoginPage",
  data() {
    return {
      drawer: false, // Controls the sidebar visibility
      email: "",
      password: "",
    };
  },
  methods: {
    async login() {
      try {
        // Log in the user with Supabase
        const { error } = await supabase.auth.signInWithPassword({
          email: this.email,
          password: this.password,
        });

        if (error) throw error;

        alert("Login successful!");

        // Redirect to home page
        this.$router.push("/home");
      } catch (error) {
        console.error("Error during login:", error.message);
        alert("Login failed: " + error.message);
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

.login-icon-wrapper {
  display: inline-block;
  padding: 16px;
  background: linear-gradient(135deg, #4A90A4 0%, #6B5B95 100%);
  border-radius: 50%;
}

.page-title {
  color: #2C3E50;
  font-size: 2rem;
}

.page-subtitle {
  color: #5D6D7E;
  font-size: 1rem;
  margin-top: 8px;
}

.login-card {
  border-radius: 20px;
  background-color: #ffffff;
}

.card-title {
  color: #2C3E50;
  font-weight: 700;
}

.login-btn {
  text-transform: none;
  font-weight: 600;
  font-size: 1rem;
  padding: 12px;
}

.signup-text {
  color: #5D6D7E;
  margin-bottom: 4px;
}
</style>
