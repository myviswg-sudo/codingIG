radio.onReceivedNumber(function (receivedNumber) {
    serial.redirect(
    SerialPin.USB_RX,
    SerialPin.USB_TX,
    BaudRate.BaudRate115200
    )
    if (true) {
        doSomething()
    } else {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
function doSomething () {
    led.plotBarGraph(
    67,
    Math.map(12, 98, 37, 1, 1e+99) % Math.sqrt(0),
    true
    )
    game.startCountdown(10000)
}
control.onEvent(EventBusSource.MICROBIT_ID_BUTTON_A, EventBusValue.MICROBIT_EVT_ANY, function () {
    control.raiseEvent(
    EventBusSource.MICROBIT_ID_BUTTON_A,
    control.deviceSerialNumber()
    )
})
led.plot(3, 4)
basic.showIcon(IconNames.Yes)
basic.showString("67 ")
basic.showArrow(ArrowNames.SouthEast)
basic.showLeds(`
    . # # # .
    . # . . .
    . # # # .
    . # . # .
    . # # # .
    `)
basic.showLeds(`
    . # # # .
    . # . # .
    . . . # .
    . . . # .
    . . . # .
    `)
basic.showNumber(67)
music.play(music.stringPlayable("E G C5 A E G A F ", 120), music.PlaybackMode.UntilDone)
basic.forever(function () {
    if (true) {
        led.plotBarGraph(
        0,
        0
        )
    } else {
        let list: number[] = []
        for (let value of list) {
            basic.showNumber(input.soundLevel())
        }
        led.stopAnimation()
        music.stopAllSounds()
    }
    music.stopMelody(MelodyStopOptions.All)
})
basic.forever(function () {
    while (true) {
        music.setVolume(127)
        music.play(music.tonePlayable(262, 35 + 32), music.PlaybackMode.UntilDone)
        music.play(music.stringPlayable("A F B D G A E C ", 120), music.PlaybackMode.UntilDone)
    }
    if (true) {
        basic.showLeds(`
            . . # . .
            . . # . .
            # # . . #
            # . . . #
            # # # # #
            `)
    }
})
basic.forever(function () {
    if (true) {
        music.play(music.stringPlayable("- - - - - - - - ", 120), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        music.ringTone(262)
        music.rest(music.beat(BeatFraction.Whole))
        music.setVolume(music.volume())
        music.changeTempoBy(music.tempo())
        music.setTempo(music.beat(BeatFraction.Whole))
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Dadadadum), music.PlaybackMode.InBackground)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
        music.play(music.createSoundExpression(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
        music.setBuiltInSpeakerEnabled(true)
        if (true) {
            radio.setGroup(1)
            radio.sendNumber(0)
            radio.sendValue("name", 0)
            radio.sendString("")
            radio.setTransmitPower(7)
            radio.setTransmitSerialNumber(true)
            radio.setFrequencyBand(0)
            radio.raiseEvent(
            EventBusSource.MICROBIT_ID_BUTTON_A,
            EventBusValue.MICROBIT_EVT_ANY
            )
        } else {
            input.calibrateCompass()
            input.setAccelerometerRange(AcceleratorRange.OneG)
            input.setSoundThreshold(SoundThreshold.Loud, 128)
        }
    } else if (false) {
    	
    } else if (false) {
    	
    } else {
        led.plotBrightness(led.pointBrightness(0, 0), led.brightness(), 255)
        led.plot(0, 0)
        led.toggle(0, 0)
        led.unplot(0, 0)
        led.plotBarGraph(
        0,
        0
        )
        led.plotBrightness(0, 0, 255)
        led.setBrightness(255)
        led.enable(true)
        led.setDisplayMode(DisplayMode.BlackAndWhite)
    }
    if (true) {
        for (let index = 0; index < 4; index++) {
        	
        }
    } else {
    	
    }
    if (true) {
    	
    } else {
    	
    }
    if (true) {
    	
    } else {
        if (true) {
        	
        } else {
        	
        }
    }
    if (true) {
    	
    } else {
    	
    }
    if (true) {
    	
    } else {
    	
    }
    if (true) {
        if (true) {
            if (true) {
            	
            } else {
            	
            }
        } else {
        	
        }
    } else {
    	
    }
})
