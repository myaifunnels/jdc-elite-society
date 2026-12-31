#!/bin/sh
# Lays music/jdc-epic-theme.wav (24 s) under two turns of a 12 s looping poster (keep out/silent.mp4 to one run at a time). Usage: sh add-music.sh <id>
set -e
npx remotion ffmpeg -y -v error -i "out/$1.mp4" -map 0:v -c copy out/silent.mp4 # drop the empty sound track, it is longer than the picture
printf "file '%s'\nfile '%s'\n" "$PWD/out/silent.mp4" "$PWD/out/silent.mp4" > out/list.txt
npx remotion ffmpeg -y -v error -f concat -safe 0 -i out/list.txt -i music/jdc-epic-theme.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 24 -movflags +faststart "out/$1-music.mp4"
npx remotion ffprobe -v error -show_entries stream=codec_name,duration,nb_frames -show_entries format=size "out/$1-music.mp4"
