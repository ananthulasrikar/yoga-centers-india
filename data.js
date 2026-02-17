// Yoga centers data across different states in India
const yogaCenters = [
    // Maharashtra
    {
        name: "The Yoga Institute",
        lat: 19.0760,
        lng: 72.8777,
        state: "Maharashtra",
        city: "Mumbai",
        address: "Shri Yogendra Marg, Prabhat Colony, Santacruz East, Mumbai",
        type: "Traditional Yoga",
        description: "One of the oldest organized yoga centers in the world, founded in 1918"
    },
    {
        name: "Kaivalyadhama Yoga Institute",
        lat: 19.4305,
        lng: 73.3558,
        state: "Maharashtra",
        city: "Lonavala",
        address: "Lonavala, Pune District",
        type: "Research & Training",
        description: "Scientific research and traditional yoga teachings since 1924"
    },
    
    // Karnataka
    {
        name: "Swami Vivekananda Yoga Anusandhana Samsthana",
        lat: 12.9716,
        lng: 77.5946,
        state: "Karnataka",
        city: "Bangalore",
        address: "Kalluballu, Jigani, Anekal Taluk, Bangalore",
        type: "University",
        description: "Deemed university dedicated to yoga education and research"
    },
    {
        name: "Patanjali Yogpeeth",
        lat: 12.9698,
        lng: 77.7500,
        state: "Karnataka",
        city: "Bangalore",
        address: "Whitefield, Bangalore",
        type: "Wellness Center",
        description: "Comprehensive yoga and wellness center"
    },
    
    // Tamil Nadu
    {
        name: "Krishnamacharya Yoga Mandiram",
        lat: 13.0827,
        lng: 80.2707,
        state: "Tamil Nadu",
        city: "Chennai",
        address: "31 Fourth Cross Street, RK Nagar, Chennai",
        type: "Traditional Yoga",
        description: "Follows the teachings of Sri T. Krishnamacharya"
    },
    {
        name: "Isha Yoga Center",
        lat: 11.0026,
        lng: 76.7340,
        state: "Tamil Nadu",
        city: "Coimbatore",
        address: "Velliangiri Foothills, Ishana Vihar Post, Coimbatore",
        type: "Ashram",
        description: "Founded by Sadhguru, offers various yoga programs"
    },
    
    // Kerala
    {
        name: "Sivananda Yoga Vedanta Dhanwantari Ashram",
        lat: 8.7642,
        lng: 76.8936,
        state: "Kerala",
        city: "Trivandrum",
        address: "Neyyar Dam, Trivandrum District",
        type: "Ashram",
        description: "Traditional yoga ashram in a serene natural setting"
    },
    {
        name: "Kerala Yoga Centre",
        lat: 9.9312,
        lng: 76.2673,
        state: "Kerala",
        city: "Kochi",
        address: "Fort Kochi, Ernakulam",
        type: "Wellness Center",
        description: "Offers authentic Kerala yoga experiences"
    },
    
    // Delhi NCR
    {
        name: "Morarji Desai National Institute of Yoga",
        lat: 28.6139,
        lng: 77.2090,
        state: "Delhi",
        city: "New Delhi",
        address: "68, Ashoka Road, New Delhi",
        type: "Government Institute",
        description: "Autonomous organization under Ministry of AYUSH"
    },
    
    // Uttarakhand
    {
        name: "Parmarth Niketan",
        lat: 30.0869,
        lng: 78.2676,
        state: "Uttarakhand",
        city: "Rishikesh",
        address: "Swargashram, Rishikesh",
        type: "Ashram",
        description: "Largest ashram in Rishikesh, hosts International Yoga Festival"
    },
    {
        name: "Yoga Niketan",
        lat: 30.1025,
        lng: 78.2945,
        state: "Uttarakhand",
        city: "Rishikesh",
        address: "Muni Ki Reti, Rishikesh",
        type: "Ashram",
        description: "Traditional yoga ashram founded in 1964"
    },
    {
        name: "The Beatles Ashram (Chaurasi Kutia)",
        lat: 30.1097,
        lng: 78.3018,
        state: "Uttarakhand",
        city: "Rishikesh",
        address: "Rajaji National Park, Rishikesh",
        type: "Heritage Site",
        description: "Historic ashram where The Beatles stayed in 1968"
    },
    
    // Goa
    {
        name: "Purple Valley Yoga Centre",
        lat: 15.5937,
        lng: 73.7390,
        state: "Goa",
        city: "Assagao",
        address: "Bairo Alto, Assagao, Bardez",
        type: "Retreat Center",
        description: "Specializes in Ashtanga Yoga retreats"
    },
    
    // West Bengal
    {
        name: "Ramakrishna Mission Yoga Institute",
        lat: 22.5726,
        lng: 88.3639,
        state: "West Bengal",
        city: "Kolkata",
        address: "Belur Math, Howrah",
        type: "Traditional Institute",
        description: "Offers yoga education based on Vedantic philosophy"
    },
    
    // Rajasthan
    {
        name: "Ananda Yoga Village",
        lat: 26.9124,
        lng: 75.7873,
        state: "Rajasthan",
        city: "Jaipur",
        address: "Amer Road, Jaipur",
        type: "Wellness Center",
        description: "Yoga and wellness center in the Pink City"
    },
    
    // Gujarat
    {
        name: "Dev Sanskriti Vishwavidyalaya Ahmedabad Center",
        lat: 23.0225,
        lng: 72.5714,
        state: "Gujarat",
        city: "Ahmedabad",
        address: "Ahmedabad, Gujarat",
        type: "Educational Center",
        description: "Yoga education and spiritual development"
    },
    
    // Bihar
    {
        name: "Bihar School of Yoga",
        lat: 25.3176,
        lng: 86.4564,
        state: "Bihar",
        city: "Munger",
        address: "Ganga Darshan, Fort, Munger",
        type: "Traditional School",
        description: "Founded by Swami Satyananda Saraswati in 1963"
    },
    
    // Puducherry
    {
        name: "International Centre for Yoga Education and Research",
        lat: 11.9416,
        lng: 79.8083,
        state: "Puducherry",
        city: "Puducherry",
        address: "Kottakuppam, Puducherry",
        type: "Research Center",
        description: "Focus on yoga education and therapeutic applications"
    },
    
    // Uttarakhand
    {
        name: "Patanjali Yogpeeth",
        lat: 29.9457,
        lng: 77.7085,
        state: "Uttarakhand",
        city: "Haridwar",
        address: "Bahadrabad, Haridwar",
        type: "Mega Center",
        description: "One of the largest yoga institutes, founded by Baba Ramdev"
    },
    
    // Haryana
    {
        name: "Brahma Kumaris Headquarters",
        lat: 28.6139,
        lng: 76.9861,
        state: "Haryana",
        city: "Gurgaon",
        address: "Shanti Sarovar Campus, Gurgaon",
        type: "Spiritual Center",
        description: "Offers Raja Yoga meditation and spiritual wisdom"
    }
];
