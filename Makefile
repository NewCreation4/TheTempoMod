ZIP = ../TheTempoMod
IGNORE = .git/\* Makefile /**/*.txt .gitignore
ZFLAGS = -u -9

all:
	zip $(ZIP) . $(ZFLAGS) -r -x $(IGNORE)

clean:
	rm $(ZIP).zip

.PHONY: all clean

# For testing in mobile with Termux.
