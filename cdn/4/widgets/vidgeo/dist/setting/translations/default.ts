export default {
    _widgetLabel: 'Vidgeo',
  
    // Section Labels
    mapWidgetSectionLabel: 'Map Widget',
    playerOptions: 'Player Options',
    videoSourceSettings: 'Source Options',
    videoDirectionSettings: 'Direction Options',
  
    // Data Source Labels and Help Text
    videosDataSourceLabel: 'Videos Feature Layer',
    videosDataSourceSelectLabel: 'Videos Feature Layer',
    videosDataSourceSelectHelpText: "Videos polyline feature layer. This feature layer should contain the information required to resolve the video source (url). The layer must be m-enabled with strictly increasing values representing the video time in seconds.",
  
    // Video Field Labels
    videoIdFieldSelectLabel: 'Video Id Field',
    videoSourceExpressionLabel: 'Video URL',
    videoProjectionExpressionLabel: 'Video Projection',
    videoTypeExpressionLabel: 'Video MIME Type',
    videoPosterExpressionLabel: 'Video Preview Poster',
    videoBaseRotationExpressionLabel: 'Relative Camera Rotation',
    videoInitialRotationExpressionLabel: 'Initial Video Rotation',
    directionLockExpressionLabel: 'Enable Direction Lock',
    directionLockDirectionExpressionLabel: 'Direction Lock Azimuth',
  
    // Player Options Labels and Help Text
    autoplay: 'Autoplay',
    autoplayHelpText: 'Specifies whether videos should autoplay on video selection/change/load.',
    muteOnStartup: 'Mute on Startup',
    muteOnStartupHelpText: 'Specifies whether the player should be muted by default.',
    displayViewDirectionIndicatorLabel: 'View Direction Indicator',
    displayViewDirectionIndicatorHelpText: 'Specifies whether to display the view direction indicator for 360° videos.',
    fullScreenControl: 'Full Screen Control',
    pictureInPictureControl: 'Picture in Picture Control',
    enableFeatureClick: 'Select on Click',
    enableFeatureClickHelpText: 'Specifies whether to enable video feature selection upon clicking the feature in the map, independent of whether selection tools are available and enabled.',
    displayToolbar: 'Display Toolbar',
    displayToolbarHelpText: 'Displays the Vidgeo Controls toolbar as an embedded toolbar within the Vidgeo widget. For additional flexibility, an external modular toolbar can be used via the Vidgeo Controls widget. If the Vidgeo Controls widget is used, the internal toolbar should not be displayed.',
  
    // Expression Help Text
    videoUrlHelpText: 'Value or expression to resolve the url of the video. The configured URL must be accessible to the user/application. If the video URL requires authentication, a signed URL, authentication token, proxy, or other mechanism for authentication may be required.',
    videoProjectionHelpText: 'Value or expression to resolve the video\'s projection. Acceptable values are Standard or 360. Anything other than 360 will be treated as standard (including null/empty). When video source contains a mix of standard and 360° videos, a field should be used to specify video projection on a per-video basis.',
    videoTypeExpressionHelpText: 'Value or expression to resolve the video\'s MIME type. If left blank, the MIME type will be inferred from the video extension. This value can usually be left blank unless video extensions (.mov, .mp4, etc.) are not visible in the url.',
    videoPosterExpressionHelpText: 'Value or expression to resolve a "poster" image to be displayed before the video is played. This is commonly used either to display a video preview image or organization logo.',
    videoBaseRotationExpressionHelpText: 'Value or expression defining the rotation of the camera for 360 videos, relative to the camera\'s trajectory. For example, if a 360 camera was mounted facing 90° to the left of the direction of travel, a value of -90 or 270 would ensure that the directional information correctly corresponds to the camera direction.',
    videoInitialRotationExpressionHelpText: 'Value or expression defining the initial rotation of the video for 360 videos, relative to the camera\'s "forward" direction. For example, if a 360 camera was mounted facing 90° to the left of the direction of travel, a value of -90 or 270 would ensure that the video faces the direction of travel when initially loaded/played. This setting is typically used when a non-zero value is used for Relative Camera Rotation, permitting the video to face the direction of travel on playback. When Relative Camera Rotation is specified, this value should typically be opposite/negative angle relative to Relative Camera Rotation.',
    directionLockExpressionHelpText: 'Value or expression specifying whether "direction lock" (also known as "world lock") was used when capturing the video. When direction lock is enabled, the video will face the same compass direction throughout its duration, rather than changing as the camera rotation changes. The expression result should be "truthy" or "falsy". False/Falsy values include NULL, "", "False", "F", "No", "N", and 0. All other values will be considered True/Truthy.',
    directionLockDirectionExpressionHelpText: 'When direction lock is enabled, value or expression defining the azimuth/direction of the video. If direction lock is not enabled, the video\'s direction will follow its initial trajectory. Note that if "Base Rotation" is specified, it will still be applied even when direction lock is enabled.'
  }
  