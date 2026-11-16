export default function AboutPage() {
    return (
        <section className="panel" style={{ maxWidth: '700px', margin: '20px auto' }}>
            <h2>About BeautyStudio</h2>
            <p>
                BeautyStudio is a personal cosmetic collection manager built step by step
                throughout the semester as part of the Web Technologies course project.
            </p>
            <p>
                It allows you to organize beauty essentials by category (Makeup, Skincare,
                Haircare, Bodycare) and target area, toggle stock availability in real time,
                and inspect full product details.
            </p>
            <p>
                <strong>Tech stack:</strong> React, Vite, React Router, CSS Modules, JSON Server.
            </p>
        </section>
    );
}