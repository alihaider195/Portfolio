import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));
const routeAliases = new Map([
    ["/about", "/about/index.html"],
    ["/services", "/services/index.html"],
    ["/projects", "/projects/index.html"],
    ["/technologies", "/technologies/index.html"],
    ["/contact", "/contact/index.html"]
]);

export default defineConfig({
    appType: "mpa",
    plugins: [{
        name: "portfolio-route-aliases",
        configureServer(server) {
            server.middlewares.use((request, response, next) => {
                if (!request.url) return next();
                const [pathname, query] = request.url.split("?");
                const destination = routeAliases.get(pathname);
                if (destination) {
                    request.url = query ? `${destination}?${query}` : destination;
                }
                next();
            });
        }
    }],
    build: {
        rollupOptions: {
            input: {
                home: resolve(root, "index.html"),
                about: resolve(root, "about", "index.html"),
                services: resolve(root, "services", "index.html"),
                projects: resolve(root, "projects", "index.html"),
                technologies: resolve(root, "technologies", "index.html"),
                contact: resolve(root, "contact", "index.html")
            }
        }
    }
});
