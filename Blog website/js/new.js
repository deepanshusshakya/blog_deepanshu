// Generate unique ID for new posts
function generateId() {
    return Date.now().toString();
}

// Sample data initialization (for consistency)
let blogPosts = [];

function initializeSampleData() {
    if (blogPosts.length === 0) {
        blogPosts = [
            {
                id: '1',
                title: 'Welcome to My Blog',
                content: 'This is my first blog post! I\'m excited to share my thoughts and experiences with you. This blog will cover topics about web development, technology, and personal insights.\n\nStay tuned for more interesting content coming soon!',
                date: new Date('2024-01-15')
            },
            {
                id: '2',
                title: 'Getting Started with Frontend Development',
                content: 'Frontend development is an exciting field that combines creativity with technical skills. In this post, I\'ll share some tips for beginners who want to start their journey in web development.\n\n1. Learn HTML fundamentals\n2. Master CSS styling\n3. Understand JavaScript basics\n4. Practice with real projects\n\nRemember, consistency is key to becoming a successful developer!',
                date: new Date('2024-01-20')
            },
            {
                id: '3',
                title: 'The Importance of Responsive Design',
                content: 'In today\'s mobile-first world, responsive design is not just an option—it\'s a necessity. Users access websites from various devices, and your site needs to look great on all of them.\n\nKey principles of responsive design:\n- Use flexible grid layouts\n- Implement media queries\n- Optimize images for different screen sizes\n- Test on multiple devices\n\nA responsive website provides better user experience and improves your SEO rankings.',
                date: new Date('2024-01-25')
            }
        ];
    }
}

// Save new post
function savePost(title, content) {
    const newPost = {
        id: generateId(),
        title: title.trim(),
        content: content.trim(),
        date: new Date()
    };
    
    blogPosts.push(newPost);
    return newPost;
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    const titleInput = document.getElementById('title');
    const contentInput = document.getElementById('content');
    const title = titleInput.value;
    const content = contentInput.value;
    
    // Basic validation
    if (!title || !content) {
        alert('Please fill in both title and content fields.');
        return;
    }
    
    if (title.length > 200) {
        alert('Title must be less than 200 characters.');
        return;
    }
    
    try {
        const post = savePost(title, content);
        
        // Show success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success';
        successDiv.innerHTML = '<p>Post created successfully! Redirecting to home page...</p>';
        
        const form = document.getElementById('post-form');
        form.parentNode.insertBefore(successDiv, form);
        
        // Redirect after short delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    } catch (error) {
        alert('Error creating post. Please try again.');
        console.error('Error saving post:', error);
    }
}

// Initialize form
function initializeForm() {
    initializeSampleData();
    const form = document.getElementById('post-form');
    form.addEventListener('submit', handleFormSubmit);
    
    // Focus on title input
    document.getElementById('title').focus();
}

// Initialize page
document.addEventListener('DOMContentLoaded', initializeForm);