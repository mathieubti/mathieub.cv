# Écrit _config.ci.yml à partir des variables du service (GitLab CI ou GitHub Actions),
# pour ne jamais écrire les adresses à la main.
require "uri"
require "yaml"

cms = YAML.safe_load_file("_config.yml").fetch("cms")

if ENV["GITHUB_ACTIONS"] == "true"
  # GitHub Pages : l'adresse vient de actions/configure-pages (PAGES_URL), sinon on la déduit du dépôt.
  repo = ENV.fetch("GITHUB_REPOSITORY")
  owner, name = repo.split("/", 2)
  fallback = name.downcase == "#{owner.downcase}.github.io" ? "https://#{owner}.github.io" : "https://#{owner}.github.io/#{name}"
  pages = URI(ENV["PAGES_URL"].to_s.empty? ? fallback : ENV["PAGES_URL"])
  cms["backend"] = "github"
  cms["repo"] = repo
  cms["branch"] = ENV.fetch("GITHUB_REF_NAME", cms["branch"])
else
  # GitLab Pages
  pages = URI(ENV.fetch("CI_PAGES_URL"))
  cms["backend"] = "gitlab"
  cms["repo"] = ENV.fetch("CI_PROJECT_PATH")
  cms["branch"] = ENV.fetch("CI_DEFAULT_BRANCH")
  cms["gitlab_url"] = ENV.fetch("CI_SERVER_URL")
  cms["app_id"] = ENV["CMS_APP_ID"] unless ENV["CMS_APP_ID"].to_s.empty?
end

origin = "#{pages.scheme}://#{pages.host}"
origin += ":#{pages.port}" unless pages.port == pages.default_port

File.write("_config.ci.yml", { "url" => origin, "baseurl" => pages.path.chomp("/"), "cms" => cms }.to_yaml)
