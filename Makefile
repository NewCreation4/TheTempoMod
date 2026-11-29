ZIP = ../TheTempoMod
IGNORE = .git/\* Makefile /**/*.txt .gitignore
ZFLAGS = -u -9

$(ZIP).zip: ./**
	zip $(ZIP) . $(ZFLAGS) -r -x $(IGNORE)

# For testing in mobile with Termux.
