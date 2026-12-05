# HTML injection audit (generated)

Generated: 2026-10-21T00:19:24.540Z

| Metric | Value |
|--------|------:|
| Files with `.innerHTML =` | 123 |
| Total `.innerHTML =` assignments | 356 |
| Files with any sanitizer import in same file | 40 |
| Files without sanitizer import (heuristic) | 83 |
| Files with `insertAdjacentHTML` | 17 |
| Files with `dangerouslySetInnerHTML` | 7 |
| Files calling `DOMPurify.sanitize()` | 6 |

## Unsanitized files (by assignment count)

| Count | File |
|------:|------|
| 6 | `src/components/recordingcreator/recordingfields.js` |
| 5 | `src/components/recordingcreator/seriesrecordingeditor.js` |
| 5 | `src/components/recordingcreator/recordingcreator.js` |
| 4 | `src/components/nowPlayingBar/nowPlayingBar.js` |
| 4 | `src/components/homesections/homesections.js` |
| 4 | `src/components/imageDownloader/imageDownloader.js` |
| 3 | `src/components/imageUploader/imageUploader.js` |
| 3 | `src/components/viewContainer.js` |
| 3 | `src/components/multiSelect/multiSelect.js` |
| 3 | `src/components/upnextdialog/upnextdialog.js` |
| 3 | `src/components/accessSchedule/accessSchedule.js` |
| 3 | `src/components/tvproviders/schedulesdirect.js` |
| 3 | `src/apps/legacy/controllers/music/musicrecommended.js` |
| 3 | `src/apps/legacy/controllers/movies/moviecollections.js` |
| 3 | `src/apps/legacy/controllers/music/musicalbums.js` |
| 3 | `src/apps/legacy/controllers/music/musicartists.js` |
| 3 | `src/apps/legacy/controllers/shows/episodes.js` |
| 3 | `src/apps/legacy/controllers/shows/tvshows.js` |
| 2 | `src/scripts/itemsByName.js` |
| 2 | `src/scripts/alphanumericshortcuts.js` |
| 2 | `src/elements/emby-slider/emby-slider.js` |
| 2 | `src/elements/emby-progressring/emby-progressring.js` |
| 2 | `src/components/imageeditor/imageeditor.js` |
| 2 | `src/components/userdatabuttons/userdatabuttons.js` |
| 2 | `src/components/tunerPicker.js` |
| 2 | `src/components/favoriteitems.js` |
| 2 | `src/components/filterdialog/filterdialog.js` |
| 2 | `src/components/playerstats/playerstats.js` |
| 2 | `src/components/sortmenu/sortmenu.js` |
| 2 | `src/components/metadataEditor/personEditor.js` |
| 2 | `src/components/maintabsmanager.js` |
| 2 | `src/apps/legacy/controllers/livetv/livetvchannels.js` |
| 2 | `src/apps/legacy/controllers/livetv/livetvschedule.js` |
| 2 | `src/apps/legacy/controllers/list.js` |
| 2 | `src/apps/wizard/controllers/settings/index.js` |
| 2 | `src/apps/legacy/controllers/movies/movies.js` |
| 2 | `src/apps/legacy/controllers/music/songs.js` |
| 1 | `src/index.jsx` |
| 1 | `src/scripts/libraryBrowser.js` |
| 1 | `src/plugins/youtubePlayer/plugin.js` |
| 1 | `src/lib/legacy/domParserTextHtml.js` |
| 1 | `src/plugins/logoScreensaver/plugin.js` |
| 1 | `src/plugins/comicsPlayer/plugin.js` |
| 1 | `src/plugins/bookPlayer/plugin.js` |
| 1 | `src/plugins/pdfPlayer/plugin.js` |
| 1 | `src/elements/emby-itemscontainer/emby-itemscontainer.js` |
| 1 | `src/plugins/syncPlay/ui/settings/SettingsEditor.js` |
| 1 | `src/elements/emby-itemscontainer/ItemsContainer.tsx` |
| 1 | `src/elements/emby-scrollbuttons/emby-scrollbuttons.js` |
| 1 | `src/components/loading/loading.ts` |
| 1 | `src/components/subtitlesync/subtitlesync.js` |
| 1 | `src/components/homesections/sections/liveTv.ts` |
| 1 | `src/components/homesections/sections/resume.ts` |
| 1 | `src/components/guide/guide-settings.js` |
| 1 | `src/components/homesections/sections/activeRecordings.ts` |
| 1 | `src/components/homesections/sections/libraryTiles.ts` |
| 1 | `src/components/homesections/sections/nextUp.ts` |
| 1 | `src/components/playback/skipsegment.ts` |
| 1 | `src/components/slideshow/slideshow.js` |
| 1 | `src/components/viewSettings/viewSettings.js` |
| 1 | `src/apps/dashboard/controllers/livetvguideprovider.js` |
| 1 | `src/components/subtitlesettings/subtitlesettings.js` |
| 1 | `src/components/playback/brightnessosd.js` |
| 1 | `src/apps/dashboard/controllers/livetvtuner.js` |
| 1 | `src/components/htmlMediaHelper.js` |
| 1 | `src/components/playback/volumeosd.js` |
| 1 | `src/components/playback/playerSelectionMenu.js` |
| 1 | `src/components/settingshelper.js` |
| 1 | `src/components/refreshdialog/refreshdialog.js` |
| 1 | `src/components/prompt/prompt.js` |
| 1 | `src/components/tvproviders/xmltv.js` |
| 1 | `src/components/imageOptionsEditor/imageOptionsEditor.js` |
| 1 | `src/components/recordingcreator/recordingeditor.js` |
| 1 | `src/components/alphaPicker/alphaPicker.js` |
| 1 | `src/apps/legacy/controllers/livetv/livetvrecordings.js` |
| 1 | `src/apps/legacy/controllers/livetv/livetvsuggested.js` |
| 1 | `src/apps/legacy/controllers/livetv/livetvseriestimers.js` |
| 1 | `src/apps/wizard/controllers/start/index.js` |
| 1 | `src/apps/legacy/controllers/music/musicplaylists.js` |
| 1 | `src/apps/legacy/controllers/shows/tvupcoming.js` |
| 1 | `src/apps/legacy/controllers/music/musicgenres.js` |
| 1 | `src/apps/legacy/controllers/favorites.js` |
| 1 | `src/apps/legacy/controllers/edititemmetadata.js` |

## insertAdjacentHTML

- `src/elements/emby-radio/emby-radio.js`
- `src/elements/emby-scroller/emby-scroller.js`
- `src/elements/emby-slider/emby-slider.js`
- `src/elements/emby-checkbox/emby-checkbox.js`
- `src/elements/emby-select/emby-select.js`
- `src/elements/emby-collapse/emby-collapse.js`
- `src/elements/emby-toggle/emby-toggle.js`
- `src/components/nowPlayingBar/nowPlayingBar.js`
- `src/apps/legacy/controllers/itemDetails/index.js`
- `src/apps/legacy/controllers/list.js`
- `src/components/remotecontrol/remotecontrol.js`
- `src/components/cardbuilder/cardBuilder.js`
- `src/components/userdatabuttons/userdatabuttons.js`
- `src/components/guide/guide.js`
- `src/components/filterdialog/filterIndicator.js`
- `src/components/appFooter/appFooter.js`
- `src/components/playback/skipsegment.ts`

## dangerouslySetInnerHTML

- `src/elements/CheckBoxElement.tsx`
- `src/elements/IconButtonElement.tsx`
- `src/elements/ItemsScrollerContainerElement.tsx`
- `src/elements/SelectElement.tsx`
- `src/components/ConnectionErrorPage.tsx`
- `src/components/MarkdownBox.tsx`
- `src/apps/legacy/features/search/components/SearchResultsRow.tsx`

## DOMPurify.sanitize call sites

- `src/plugins/htmlVideoPlayer/plugin.js`
- `src/apps/legacy/controllers/itemDetails/index.js`
- `src/components/MarkdownBox.tsx`
- `src/components/ConnectionErrorPage.tsx`
- `src/components/dialog/dialog.js`
- `src/components/listview/listview.js`
