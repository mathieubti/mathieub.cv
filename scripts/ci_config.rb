# Writes _config.ci.yml from GitLab's built-in CI variables, so you never hard-code addresses.
require "uri"
require "yaml"

pages = URI(ENV.fetch("CI_PAGES_URL"))
origin = "#{pages.scheme}://#{pages.host}"
origin += ":#{pages.port}" unless pages.port == pages.default_port

cms = YAML.safe_load_file("_config.yml").fetch("cms")
cms["repo"] = ENV.fetch("CI_PROJECT_PATH")
cms["branch"] = ENV.fetch("CI_DEFAULT_BRANCH")
cms["gitlab_url"] = ENV.fetch("CI_SERVER_URL")
cms["app_id"] = ENV["CMS_APP_ID"] unless ENV["CMS_APP_ID"].to_s.empty?

File.write("_config.ci.yml", { "url" => origin, "baseurl" => pages.path.chomp("/"), "cms" => cms }.to_yaml)
