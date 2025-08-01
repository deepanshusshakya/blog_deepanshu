// Blog data management using memory storage only
let blogPosts = [];

// Initialize with sample data if no posts exist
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

// Get excerpt from content
function getExcerpt(content, length = 150) {
    return content.length > length ? content.substring(0, length) + '...' : content;
}

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Load and display posts
function loadPosts() {
    initializeSampleData();
    const container = document.getElementById('posts-container');
    
    if (blogPosts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No blog posts yet. <a href="new.html">Create your first post!</a></p>
            </div>
        `;
        return;
    }

    // Sort posts by date (newest first)
    const sortedPosts = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const postsHTML = sortedPosts.map(post => `
        <article class="post-card">
            <h3 class="post-title">
                <a href="post.html?id=${post.id}">${post.title}</a>
            </h3>
            <div class="post-meta">
                <time datetime="${new Date(post.date).toISOString()}">
                    ${formatDate(post.date)}
                </time>
            </div>
            <div class="post-excerpt">
                ${getExcerpt(post.content)}
            </div>
            <a href="post.html?id=${post.id}" class="read-more">Read More →</a>
        </article>
    `).join('');

    container.innerHTML = `<div class="posts-grid">${postsHTML}</div>`;
}

// Initialize page
document.addEventListener('DOMContentLoaded', loadPosts);