function openSidebar() {
    document.querySelector(".sidebar").style.right = "0";
}

function closeSidebar() {
    document.querySelector(".sidebar").style.right = "-260px";
}
const counters = document.querySelectorAll('.count');
const speed = 200;

const countUp = (counter) => {
    const target = +counter.getAttribute('data-target');
    let count = 0;

    const updateCount = () => {
        const increment = target / speed;
        count += increment;

        if (count < target) {
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(updateCount);
        } else {
            counter.innerText = target + "+"; // ADD + HERE
        }
    };

    updateCount();
};

const observer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.5 }
);

counters.forEach(counter => observer.observe(counter));
const circles = document.querySelectorAll('.circle-box circle:last-child');

const animateCircle = (circle) => {
    const progress = circle.getAttribute('data-progress');
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    const offset = circumference - (progress / 100) * circumference;
    circle.style.strokeDashoffset = offset;
};

const circleObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCircle(entry.target);
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.5 }
);

circles.forEach(circle => circleObserver.observe(circle));
