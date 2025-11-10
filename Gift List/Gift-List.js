
const pages = {
    home: {
        title: 'Home - Remy\'s Gift List',
        content: `
            <section class="Introduction">
            <div class="Introduction-content">
                <h1>Remy's Gift List</h1>
                <p>This is a list of gifts that Remy would like to receive for his birthday, Hanukkah, and other special occasions.</p>
            </div>
        </section>
        <section class="Quick-links">
            <div class="Quick-links-content">
                <h1>Quick Links</h1>
                <a href="#birthday" onclick="navigateToPage('birthday'); return false;" class="quick-links-card">
                    <h3>Birthday</h3>
                    <p>This is a list of gifts that Remy would like to receive for his birthday.</p>
                </a>
                <a href="#hanukkah" onclick="navigateToPage('hanukkah'); return false;" class="quick-links-card">
                    <h3>Hanukkah</h3>
                    <p>This is a list of gifts that Remy would like to receive for Hanukkah.</p>
                </a>
                <a href="#other" onclick="navigateToPage('other'); return false;" class="quick-links-card">
                    <h3>Other</h3>
                    <p>This is a list of gifts that Remy would like to receive for other special occasions.</p>
                </a>
            </div>
            </section>
        `,
    },
    birthday: {
        title: 'Birthday - Remy\'s Gift List',
        content: `
            <section class="Birthday">
                <div class="Holiday-List-title">
                    <h1>What I Want for My Birthday</h1>
                </div>
                <div class="Holiday-List-content">
                <p>this is currently unavailable, Sorry for the inconvenience.</p>
                </div>
            </section>
        `,
    },
    hanukkah: {
        title: 'Hanukkah - Remy\'s Gift List',
        content: `
            <section class="Hanukkah">
                <div class="Holiday-List-title">
                    <h1>What I Want for Hanukkah</h1>
                </div>
            </section>
            <section class="Holiday-List">
            <div class="Holiday-List-content">
                <h2>Hanukkah Gifts</h2>
                <div class="Holiday-List-item">
                <div class="Holiday-List-item-tag">
                <p>Group Gift</p>
                </div>
                    <h2>Anker Prime Power Bank</h2>
                    <p>Anker Prime's 20,000mAh 200w power bank is $139.99 on Amazon.com. It comes in two colors, black and gold, prefferably black. It is compatible with most of my devices like my iphone, Razerblade, and my headphones. <br>You can buy the power bank <a href="https://www.amazon.com/Portable-Charger-TSA-Approved-Digital-Display/dp/B0BYNZXFM2/ref=sr_1_5?crid=9U6Q3OGIMDBH&dib=eyJ2IjoiMSJ9.t3r8Zla96I97D8jorb92I8S3qPQYPOFijuuzLF_SCernB6Yc6R3-g4_hV5rZx3BJuT5Y09HA6bf9Gl8DH8d3_64IkajBLVet8VCT5MXXhslvYUZD04QsaXzZmYcHHIx0QzlfDjitvByspAGJA_-PjUTSCn0ubmjr99Nhdj21HbIbXCIcTt25hH4sB8PIdRZ_pV2_4TzjsxRS2RhD-gzPR5BrkhNMJSwHlq1rth0aKDI.2SNon1dmgQfzuR0dLcQOZXIuc4PK2qcIYtPRzSg0-Pw&dib_tag=se&keywords=Anker%2BPrime%2BPower%2BBank%2B20k%2BWatts&qid=1762735125&sprefix=anker%2Bprime%2Bpower%2Bbank%2B20k%2Bwatts%2Caps%2C123&sr=8-5&th=1" target="_blank" class="link">here</a>.</p>
                </div>
                <div class="Holiday-List-item">
                <div class="Holiday-List-item-tag">
                <p>Group Gift</p>
                </div>
                <h2>Six Flags Prestige Season Pass</h2>
                <p>The Six Flags Prestige Season Pass is a great deal for the price of $155.00 annually and gets you unlimited accsess to all 40+ Six Flags parks in the US, Mexico, and Canada. As well as that you get 2 Free Guest tickets and some discount tickets, Free parking plus and 15% off food and merchandise. I also might do my birthday party there this year. <br>You can buy the Six Flags Prestige Season Pass <a href="https://www.sixflags.com/greatadventure/season-passes" target="_blank" class="link">here</a>.</p>
                </div>
                <div class="Holiday-List-item">
                    <h2>CMF Buds 2 pro</h2>
                    <p>The CMF Buds 2 pro are some of the best earbuds for under $60. They are $59.99* currently on Amazon.com. They are using bluetooth 5.3 and are compatible with most devices like my Razerblade and my iphone. <br>You can buy the CMF Buds 2 pro <a href="https://www.amazon.com/CMF-Buds-Pro-Cancelling-Technology/dp/B0D82ZBMBT/ref=sr_1_1_sspa?crid=37731PQ4JWIJY&dib=eyJ2IjoiMSJ9.9eQJ8UzoPJtc5PLOCLukk9oum9hq1Dd7mN7YrPdkfC5ttkT6gPsN06JpUffFSvBIO-WhmgLJtx5sAM6miIMbm_Q6dFfsdqH6tMpYW9TXuz79TSnkbf3jn35GOcDjbjkZwm5etl7U1ZSM8kMfAcUdlt3QmHzvkJbv8X5GTTNi2wUHwWgrNo0Ha3teWKMbYOmBn5M3Ffkzirupbf-W8A2hrcZMawdrdcQJZ1Ar7R8Ljjk.dst_aWelYHoCO0E-HXNwtQp4eiFFsDvTSHvXtozqyJ4&dib_tag=se&keywords=cmf%2Bbuds%2Bpro%2B2&qid=1762736373&sprefix=CMF%2Bbu%2Caps%2C141&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1" target="_blank" class="link">here</a>.</p>
                </div>
                <div class="Holiday-List-item">
                <h2>ONO Roller Aluminum</h2>
                <p>The ONO Roller is a great fidget and is very versatile. You can use it as a fidget, or even as a massager. You roll it in your hand to relax or to focus. It is $40.00 on Amazon.com. I want it in the color black. <br>You can buy the ONO Roller <a href="https://www.amazon.com/ONO-Roller-Original-Handheld-Promotes/dp/B079ZPLL97/ref=sr_1_2?crid=2XEJWIYIE1QT4&dib=eyJ2IjoiMSJ9.KAkDRnjwc0fNrAjbI5nOmhSuKbopMyFlp1qsLMOcRq_ivRRr5N_e4ebV8VQ5Dg_rRd3niTLhibpyRImH2CprxKRV-3jvESrAdtR_o1KvXilerGvPHIeSnF_TSiAuW4a-YAP8wSU4C0YzNPyvAJEY3Pu-8VRstqy_7lCjlrXfTP1VwbSfGPfK9Fmew1EDrw7UhBjI1Ki8k8ZgD0aMlMWRBPNMb703c9vzz_XG8vGg_qC7LJ6wlYgBwmtqQMcaQI2d_4HRrf8XSh7jxUNFTe8sM9jUN_mtIKAfT4_KDcmh9P4.GQRH-Wh36z5FhsA2rWD4CkLklPA76VjQoptQ-GmzFZQ&dib_tag=se&keywords=ono%2Broller&qid=1762736833&sprefix=ono%2Broler%2Caps%2C147&sr=8-2&th=1" target="_blank" class="link">here</a>.</p>
                </div>
                <div class="Holiday-List-item">
                <h2>ONO Signets</h2>
                <p>ONO Signets are a great fidget that you can use in any setting because they are quiet, also they are textured and come in a pack of 8. These very satisfying silicon balls with magnets on the inside are $40.00 on Amazon.com and come in multiple colors including saphire, and graphite which are the ones I want. <br>You can buy the ONO Signets <a href="https://www.amazon.com/ONO-Signets-Silicone-Magnetic-Textured/dp/B0F2QWR3FB/ref=sr_1_2?crid=2XYM3RPOK65U6&dib=eyJ2IjoiMSJ9.boE5VvnrAk7IOWFgHya-Xo1Xa7zwEfehwYW9iTR_mqtW7AjB-THvjhB7YuK4aq-FRn9Rq6outWFXnzI_-LiZLzU5DxH5msoP9331Nyt1UyxgFapeSvu2l4FgJ25xeXIuLLP0cxc2OdQtmGBe_pnqWY_cE3L3gVLH8Ja9oDGnb4o5VRE8r-31INhbtSlX793KjXFGm-oVQpermxFJYymS8EVJhnLxExC42-ZEmBqMm21FVl_Le0C_BYdRyvord_uvzCjPBIXMWNtoYx9nvh2uZYb06B9cUm6lzJiwKhcjNOI.uj2mjbX9C39gS7hmO3kR9PmsrG0uFDl7c2zLOMjTVqE&dib_tag=se&keywords=ono%2Bsignets&qid=1762737327&sprefix=ono%2Bsignets%2Caps%2C216&sr=8-2&th=1" target="_blank" class="link">here</a>.</p>
                </div>
                <div class="Holiday-List-item">
                <h2>Uniball Kuru Toga Pencil<h2>
                <p>This mechanical Pencil is made out of metal and is very durable. It self sharpens and self turns the lead to keep strokes even, it comes in three colors, including nocturnal black which is what I want. You can buy it on Amazon.com for $34.93 while deals last or for $35.99 on UniBall's website. <br>You can buy the Uniball Kuru Toga Pencil <a href="https://www.amazon.com/Mechanical-Rotation-All-Metal-Nocturne-M5KH1P-24/dp/B0D2BLKHVG/ref=sr_1_3?crid=2BGKGD6JMLTAM&dib=eyJ2IjoiMSJ9.E3yaVF-sQDdAavudRY5xtcLRsvCNHbKIF2jytvbBv7qfVys6TqOIGfhhtKe-h_zXOuirXWgegQzPTwKxUpXz9_hfSK8U_4kuU5ADys42aTWFW-B3NNNJx62L81iGX9qFhlPuGU4h6vqp63zWbAU6LDgI5fc-O_wkorbY0w5JB6_z703aRYggyqxooaEenyxmtQb0VTkdRi08ixCJ3SSEkliHJXe_gpU_IkIWKRz9VpRBlKvejtmuHuJbdR21HgBNnWx-R26fBAIQCUPHK23-0eeF1AMP3Q9e1u8MPPPGaVk.z1hW7aEQr5cTvPHMrIkY3o3TVRBWvjGhsf6j0yCfbv8&dib_tag=se&keywords=UNI+Kora+toga&qid=1762739382&sprefix=uni+kora+toga%2Caps%2C182&sr=8-3" target="_blank" class="link">here</a>.</p>
                </div>
                <div class="Holiday-List-item">
                <h2>Speks Fleks</h2>
                <p>Speks Fleks are a great fidget to use because they are quiet so they won't bother anyone else. It comes with 6 x shaped silicon pieces with magnets at the ends. They are $34.95 on Amazon.com and come in multiple colors including evergreen. <br>You can buy the Speks Fleks <a href="https://www.amazon.com/Speks-Fleks-Silicone-6-Piece-Building/dp/B0B4F6MS5J?ref_=ast_sto_dp&th=1" target="_blank" class="link">here</a>.</p>
                </div>
                <div class="Holiday-List-item">
                <h2>Topo Designs Pouch Wallet</h2>
                <p>This is a great small pouch that you can use as a wallet or hold other things. It has a zipper keeping all of your items safe and secure. It comes in many colors including tectonic black which is what I want. You can buy it for 17.99 on their website. <br>You can buy the Topo Designs Pouch Wallet <a href="https://topodesigns.com/products/accessory-bags?variant=44644744724533" target="_blank" class="link">here</a>.</p>
                </div>
                </section>
        `,
    },
    other: {
        title: 'Other - Remy\'s Gift List',
        content: `
            <section class="Other">
                <div class="Holiday-List-title">
                    <h1>What I Want for Other Special Occasions</h1>
                </div>
                <div class="Holiday-List-content">
                <p>this is currently unavailable, Sorry for the inconvenience.</p>
                </div>
            </section>
        `,
    },
};

// Navigation function - handles page switching
function navigateToPage(pageName, updateHash = true) {
    if (pages[pageName]) {
        // Update page title
        document.title = pages[pageName].title;
        
        // Replace main content
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = pages[pageName].content;
        
        // Update active navigation
        updateActiveNav(pageName);
        
        // Update URL hash
        if (updateHash) {
            const newHash = pageName === 'home' ? '' : `#${pageName}`;
            window.location.hash = newHash;
        }
        
        // Re-attach event listeners to new content
        attachEventListeners();
        
        // Scroll to top
        window.scrollTo(0, 0);
    } else {
        console.error(`Page "${pageName}" not found`);
    }
}

// Update active navigation link
function updateActiveNav(activePage) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activePage}`) {
            link.classList.add('active');
        }
    });
}

// Attach event listeners to navigation elements
function attachEventListeners() {
    // Set up button event listeners (if you have buttons with onclick)
    const buttons = document.querySelectorAll('[onclick*="navigateToPage"]');
    buttons.forEach(button => {
        // Remove existing listeners by cloning
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            const onclick = this.getAttribute('onclick');
            const pageName = onclick.match(/navigateToPage\('([^']+)'\)/)[1];
            navigateToPage(pageName);
        });
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set up navigation event listeners
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageName = this.getAttribute('href').substring(1);
            navigateToPage(pageName);
        });
    });
    
    // Attach event listeners to initial content
    attachEventListeners();
    
    // Handle hash changes (back/forward buttons and direct hash navigation)
    window.addEventListener('hashchange', function() {
        const pageName = getPageFromHash();
        if (pageName) {
            navigateToPage(pageName, false);
        }
    });
    
    // Get initial page from hash or default to home
    const initialPage = getPageFromHash() || 'home';
    navigateToPage(initialPage, false);
});

// Get page name from current URL hash
function getPageFromHash() {
    const hash = window.location.hash.substring(1); // Remove leading #
    if (!hash || hash === '') {
        return 'home';
    }
    return pages[hash] ? hash : 'home';
}

// Optional: Add smooth transitions
function addPageTransition() {
    const mainContent = document.getElementById('main-content');
    mainContent.style.transition = 'opacity 0.3s ease-in-out';
    
    // Fade out, change content, fade in
    mainContent.style.opacity = '0';
    setTimeout(() => {
        mainContent.style.opacity = '1';
    }, 150);
}

// Export for module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { navigateToPage, pages };
}