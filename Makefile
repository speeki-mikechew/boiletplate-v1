release:
	git checkout master
	git pull --tags
	yarn release
	git push --follow-tags origin master