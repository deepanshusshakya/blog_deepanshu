// Get post ID from URL
function getPostIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Sample data initialization (same as main.js for consistency)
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

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Find post by ID
function findPostById(id) {
    return blogPosts.find(post => post.id === id);
}

// Delete post
function deletePost(id) {
    if (confirm('Are you sure you want to delete this post?')) {
        const index = blogPosts.findIndex(post => post.id === id);
        if (index > -1) {
            blogPosts.splice(index, 1);
            window.location.href = 'index.html';
        }
    }
}

// Load and display single post
function loadPost() {
    initializeSampleData();
    const postId = getPostIdFromUrl();
    const container = document.getElementById('post-container');
    
    if (!postId) {
        container.innerHTML = `
            <div class="error">
                <p>No post ID provided. <a href="index.html">Return to home</a></p>
            </div>
        `;
        return;
    }

    const post = findPostById(postId);
    
    if (!post) {
        container.innerHTML = `
            <div class="error">
                <p>Post not found. <a href="index.html">Return to home</a></p>
            </div>
        `;
        return;
    }

    // Update page title
    document.title = `${post.title} - My Blog`;

    container.innerHTML = `
        <div class="post-full">
            <header class="post-header">
                <h1 class="post-title">${post.title}</h1>
                <div class="post-meta">
                    <time datetime="${new Date(post.date).toISOString()}">
                        Published on ${formatDate(post.date)}
                    </time>
                </div>
            </header>
            
            <div class="post-content">${post.content}</div>
            
            <div class="post-actions">
                <a href="index.html" class="btn btn-secondary">← Back to Home</a>
                <button onclick="deletePost('${post.id}')" class="btn btn-danger">Delete Post</button>
            </div>
        </div>
    `;
}

// Initialize page
document.addEventListener('DOMContentLoaded', loadPost);