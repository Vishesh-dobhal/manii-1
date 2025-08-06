"use client"

import { ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from "framer-motion";
import { useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Pastor John Smith",
    role: "Founder & Visionary",
    bio: "Guiding our mission with faith and compassion, Pastor John leads our efforts to serve the community.",
    image: "/lovable-uploads/pastor-john.png"
  },
  {
    name: "Mary Johnson",
    role: "Community Outreach",
    bio: "Mary connects with families and local leaders to identify urgent needs and opportunities for support.",
    image: "/lovable-uploads/mary-johnson.png"
  },
  {
    name: "Samuel Lee",
    role: "Fundraising Coordinator",
    bio: "Samuel organizes our fundraising campaigns and ensures every donation makes a difference.",
    image: "/lovable-uploads/samuel-lee.png"
  },
  {
    name: "Grace Williams",
    role: "Volunteer Manager",
    bio: "Grace inspires and coordinates our volunteers, building a strong and caring team.",
    image: "/lovable-uploads/grace-williams.png"
  }
];

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageLayout>
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto">
            <Link href="/" className="inline-flex items-center text-gray-500 hover:text-gray-700 mb-6 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>

            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold mb-6"
            >
              About Our Community Organization
            </motion.h1>

            <div className="prose prose-lg max-w-none">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl text-gray-600 mb-12"
              >
                We are a  organization dedicated to helping our community grow stronger by collecting funds for hospitals, schools, and other essential buildings. Our mission is rooted in faith, love, and the desire to serve those in need.
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-bold">Our Mission</h2>
                  <p className="text-gray-600">
                    Inspired by the teachings of Jesus Christ, our mission is to unite the community in acts of kindness and generosity. We believe that by working together, we can provide vital resources—such as hospitals, schools, and community centers—to those who need them most.
                  </p>
                  <p className="text-gray-600">
                    Through faith-driven fundraising and volunteer work, we strive to build a brighter, healthier, and more educated future for everyone in our community.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
                >
                  <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-gray-700 mt-1 mr-3 flex-shrink-0" />
                      <span><strong>Faith:</strong> We trust in God’s guidance and seek to reflect His love in all we do.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-gray-700 mt-1 mr-3 flex-shrink-0" />
                      <span><strong>Compassion:</strong> We care deeply for our neighbors and respond to their needs with open hearts.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-gray-700 mt-1 mr-3 flex-shrink-0" />
                      <span><strong>Community:</strong> We believe in the power of unity and collective action to create lasting change.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-gray-700 mt-1 mr-3 flex-shrink-0" />
                      <span><strong>Integrity:</strong> We are transparent and accountable in our stewardship of resources and relationships.</span>
                    </li>
                  </ul>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mb-16"
              >
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
                  <p className="text-gray-600 mb-4">
                    Our organization began with a simple idea: to help our community by coming together in faith and action. We saw families struggling to access healthcare, children without proper schools, and neighborhoods lacking safe spaces to gather and grow.
                  </p>
                  <p className="text-gray-600 mb-4">
                    Through prayer, dedication, and the generosity of our supporters, we started raising funds to build hospitals, schools, and other essential facilities. Every project is a testament to what we can achieve when we work as one body in Christ.
                  </p>
                  <p className="text-gray-600">
                    Today, we continue to expand our reach, inviting everyone to join us in this mission of hope, healing, and community building. Together, we are making a real difference—one brick, one classroom, one life at a time.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mb-16"
              >
                <h2 className="text-3xl font-bold mb-6">Our Team</h2>
                <p className="text-gray-600 mb-8">
                  Our dedicated team is made up of passionate individuals who share a common goal: to serve God by serving others. With diverse backgrounds in ministry, outreach, fundraising, and volunteer management, we are united in our commitment to building a stronger, more caring community.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {teamMembers.map((member, i) => (
                    <Card key={i} className="bg-gray-50 border border-gray-100 overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-32 h-32 relative mb-4 rounded-full overflow-hidden">
                            <img
                              src={member.image}
                              alt={member.name}
                              className="w-full h-full object-cover filter grayscale"
                            />
                          </div>
                          <h3 className="font-bold text-lg">{member.name}</h3>
                          <p className="text-gray-500 text-sm mb-2">{member.role}</p>
                          <p className="text-gray-600 text-sm">{member.bio}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="mt-16 pt-8 border-t border-gray-200">
              <Link href="/join" className="inline-flex items-center px-5 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all group">
                Join Our Mission
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
