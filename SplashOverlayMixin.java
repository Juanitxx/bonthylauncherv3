package bonth.client.mixin;

import bonth.client.BonthSplash;
import net.minecraft.client.gui.DrawContext;
import net.minecraft.client.gui.screen.SplashOverlay;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/** Dibuja la pantalla de carga de Bonth encima de la de Mojang. */
@Mixin(SplashOverlay.class)
public class SplashOverlayMixin {
    @Inject(method = "render", at = @At("TAIL"))
    private void bonth$splash(DrawContext context, int mouseX, int mouseY, float delta, CallbackInfo ci) {
        BonthSplash.render(context);
    }
}
